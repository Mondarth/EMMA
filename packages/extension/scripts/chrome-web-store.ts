/**
 * The browser extension on the Chrome Web Store: each release uploads its Chromium build to the store's item and
 * submits it for review, published once approved, with the visibility the item has. The release does not wait for the
 * review. The store takes no version twice, so a release run again for a version the store holds already, published or
 * in review, submits nothing more.
 *
 * The store's API, v2: https://developer.chrome.com/docs/webstore/api/reference/rest, as the store's publisher's
 * linked service account, with an access token the release signs in for (`google-github-actions/auth`, by GitHub's
 * own token: no key is kept).
 */

/** The store's API. */
export const CWS_API = 'https://chromewebstore.googleapis.com';

/** What talking to the store needs. */
export interface CwsOptions {
  /** An OAuth access token with the `chromewebstore` scope. */
  readonly token: string;
  /** The publisher's ID, from the developer dashboard's settings. */
  readonly publisher: string;
  /** The item's ID: the extension's. */
  readonly item: string;
  /** How to fetch: `globalThis.fetch`, or a stand-in. */
  readonly send: typeof globalThis.fetch;
  /** Waits, in milliseconds: between asking whether an upload is processed. */
  readonly sleep?: (ms: number) => Promise<void>;
}

/** A revision of the item, published or submitted, as the store gives it. */
interface CwsRevision {
  readonly state?: string;
  readonly distributionChannels?: readonly { readonly crxVersion?: string }[];
}

/** The item's status, as the store's `fetchStatus` gives it. */
export interface CwsStatus {
  readonly publishedItemRevisionStatus?: CwsRevision;
  readonly submittedItemRevisionStatus?: CwsRevision;
  /** The state of an upload of the last day that the store processed apart. */
  readonly lastAsyncUploadState?: string;
}

/**
 * Ask the store's API, as the service account.
 * @param path - The path, under {@link CWS_API}
 * @param init - The method, and a body if any
 * @param init.method - The method
 * @param init.body - The body, a build, if any
 * @param options - The token, and how to fetch
 * @returns What the store answered, as JSON
 * @throws {Error} If the store did not answer with success
 */
async function cws(path: string, init: { readonly method: string; readonly body?: Buffer }, options: CwsOptions) {
  const response = await options.send(`${CWS_API}${path}`, {
    method: init.method,
    headers: {
      Authorization: `Bearer ${options.token}`,
      ...(init.body !== undefined && { 'Content-Type': 'application/zip' }),
    },
    body: init.body === undefined ? null : new Uint8Array(init.body),
  });
  if (!response.ok)
    throw new Error(
      `The Chrome Web Store answered ${response.status} to ${init.method} ${path}: ${await response.text()}`,
    );
  return (await response.json()) as unknown;
}

/**
 * The item, as the API names it.
 * @param options - The publisher and the item
 * @param options.publisher - The publisher's ID
 * @param options.item - The item's ID
 * @returns Its name: `publishers/<publisher>/items/<item>`
 */
const itemOf = ({ publisher, item }: CwsOptions) =>
  `publishers/${encodeURIComponent(publisher)}/items/${encodeURIComponent(item)}`;

/**
 * The item's status: what is published, what is in review, and the last upload's state.
 * @param options - The token, the item, and how to fetch
 * @returns Its status
 */
export async function cwsStatus(options: CwsOptions): Promise<CwsStatus> {
  return (await cws(`/v2/${itemOf(options)}:fetchStatus`, { method: 'GET' }, options)) as CwsStatus;
}

/**
 * Whether a revision is of a version.
 * @param revision - The revision, if any
 * @param version - The version
 * @returns Whether any of its channels has the version
 */
const isOf = (revision: CwsRevision | undefined, version: string): boolean =>
  (revision?.distributionChannels ?? []).some(channel => channel.crxVersion === version);

/** How long to wait for the store to process an upload: it takes seconds, or a few minutes when busy. */
const UPLOAD_ATTEMPTS = 60;
const UPLOAD_MS = 10_000;

/** An upload's state, as the store gives it, while it is processed. */
const PROCESSING = new Set(['IN_PROGRESS', 'UPLOAD_IN_PROGRESS']);

/**
 * Upload a build to the item, and wait for the store to process it.
 * @param build - The build, zipped
 * @param version - The build's version
 * @param options - The token, the item, how to fetch, and how to wait
 * @throws {Error} If the store refuses the build, takes another version from it, or has not processed it within ten
 *   minutes
 */
export async function uploadBuild(build: Buffer, version: string, options: CwsOptions): Promise<void> {
  const sleep = options.sleep ?? (ms => new Promise<void>(resolve => setTimeout(resolve, ms)));
  const uploaded = (await cws(`/upload/v2/${itemOf(options)}:upload`, { method: 'POST', body: build }, options)) as {
    readonly uploadState?: string;
    readonly crxVersion?: string;
  };
  let state = uploaded.uploadState;
  for (let attempt = 1; state !== undefined && PROCESSING.has(state); attempt++) {
    if (attempt >= UPLOAD_ATTEMPTS) throw new Error('The Chrome Web Store has not processed the upload');
    await sleep(UPLOAD_MS);
    state = (await cwsStatus(options)).lastAsyncUploadState;
  }
  if (state !== 'SUCCEEDED')
    throw new Error(`The Chrome Web Store did not take the upload: ${state ?? 'no state given'}`);
  // Processed apart, the store says which version it took only in the item's status.
  if (uploaded.crxVersion !== undefined && uploaded.crxVersion !== version)
    throw new Error(`The Chrome Web Store took ${uploaded.crxVersion} from the build of ${version}`);
}

/**
 * Submit a release of the extension to the Chrome Web Store, for review, unless the store holds the version already:
 * upload the build, then publish it, which submits it for review, to be published once approved. Another version in
 * review is not cancelled for it: the release says so, to be decided by hand.
 * @param build - The Chromium build, zipped
 * @param version - The release's version
 * @param options - The token, the item, how to fetch, and how to wait
 * @returns `submitted`, with the state the store gives the submission, or `held` if the store holds the version already
 * @throws {Error} If another version is in review, or the store refuses the build or the submission
 */
export async function submitToStore(
  build: Buffer,
  version: string,
  options: CwsOptions,
): Promise<{ readonly result: 'submitted'; readonly state: string } | { readonly result: 'held' }> {
  const status = await cwsStatus(options);
  const { publishedItemRevisionStatus: published, submittedItemRevisionStatus: submitted } = status;
  if (isOf(published, version) || isOf(submitted, version)) return { result: 'held' };
  if (submitted?.state === 'PENDING_REVIEW') {
    const inReview = submitted.distributionChannels?.[0]?.crxVersion ?? 'another version';
    throw new Error(
      `${inReview} is in review: ${version} is not submitted over it. Cancel that submission on the developer dashboard ` +
        'and submit this one by hand, or wait for the review and run the release again',
    );
  }
  await uploadBuild(build, version, options);
  const publishing = (await cws(`/v2/${itemOf(options)}:publish`, { method: 'POST' }, options)) as {
    readonly state?: string;
  };
  return { result: 'submitted', state: publishing.state ?? 'ITEM_STATE_UNSPECIFIED' };
}
