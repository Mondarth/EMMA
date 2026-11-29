import { describe, expect, test, vi } from 'vitest';

import { CWS_API, cwsStatus, submitToStore, uploadBuild } from '../../../scripts/chrome-web-store.ts';
import type { CwsOptions } from '../../../scripts/chrome-web-store.ts';

const ITEM = `${CWS_API}/v2/publishers/2a1ca0cf-pub/items/olnfdmjbfgeaepggmpgledojnmfjgkda`;
const UPLOAD = `${CWS_API}/upload/v2/publishers/2a1ca0cf-pub/items/olnfdmjbfgeaepggmpgledojnmfjgkda:upload`;
const BUILD = Buffer.from('PK chromium build');

/**
 * A send that answers each call in turn.
 * @param answers - The responses, in order
 * @returns The send
 */
function answering(...answers: Response[]) {
  const send = vi.fn<typeof globalThis.fetch>();
  for (const answer of answers) send.mockResolvedValueOnce(answer);
  return send;
}

/**
 * The options, with a send, and a sleep that waits for nothing unless the real one is wanted.
 * @param send - The send
 * @param instant - Whether waits take no time
 * @returns The options
 */
const options = (send: typeof globalThis.fetch, instant = true): CwsOptions => ({
  token: 'ya29.token',
  publisher: '2a1ca0cf-pub',
  item: 'olnfdmjbfgeaepggmpgledojnmfjgkda',
  send,
  ...(instant && { sleep: () => Promise.resolve() }),
});

/**
 * Each call, as its method and URL.
 * @param send - The send
 * @returns Its calls
 */
const callsOf = (send: ReturnType<typeof answering>) =>
  send.mock.calls.map(([url, init]) => `${init?.method ?? 'GET'} ${url as string}`);

/**
 * A revision of the item, of a version, in a state.
 * @param state - Its state
 * @param version - Its version
 * @returns The revision
 */
const revision = (state: string, version: string) => ({ state, distributionChannels: [{ crxVersion: version }] });

describe('cwsStatus', () => {
  test("asks for the item's status, as the service account", async () => {
    const send = answering(Response.json({ publishedItemRevisionStatus: revision('PUBLISHED', '0.16.2') }));
    expect(await cwsStatus(options(send))).toEqual({ publishedItemRevisionStatus: revision('PUBLISHED', '0.16.2') });
    expect(callsOf(send)).toEqual([`GET ${ITEM}:fetchStatus`]);
    expect(new Headers(send.mock.calls[0]?.[1]?.headers).get('Authorization')).toBe('Bearer ya29.token');
  });

  test('says what the store answered otherwise', async () => {
    const send = answering(new Response('Request had insufficient authentication scopes.', { status: 403 }));
    await expect(cwsStatus(options(send))).rejects.toThrow(
      'The Chrome Web Store answered 403 to GET /v2/publishers/2a1ca0cf-pub/items/olnfdmjbfgeaepggmpgledojnmfjgkda:fetchStatus: Request had insufficient authentication scopes.',
    );
  });
});

describe('uploadBuild', () => {
  test('uploads the build, zipped, and is done once the store has taken it', async () => {
    const send = answering(Response.json({ uploadState: 'SUCCEEDED', crxVersion: '0.17.0' }));
    await uploadBuild(BUILD, '0.17.0', options(send));
    expect(callsOf(send)).toEqual([`POST ${UPLOAD}`]);
    const init = send.mock.calls[0]?.[1];
    expect(new Headers(init?.headers).get('Content-Type')).toBe('application/zip');
    expect(Buffer.from(init?.body as Uint8Array)).toEqual(BUILD);
  });

  test('waits while the store processes it apart, asking its status', async () => {
    const sleep = vi.fn(() => Promise.resolve());
    const send = answering(
      Response.json({ uploadState: 'IN_PROGRESS' }),
      Response.json({ lastAsyncUploadState: 'UPLOAD_IN_PROGRESS' }),
      Response.json({ lastAsyncUploadState: 'SUCCEEDED' }),
    );
    await uploadBuild(BUILD, '0.17.0', { ...options(send), sleep });
    expect(callsOf(send)).toEqual([`POST ${UPLOAD}`, `GET ${ITEM}:fetchStatus`, `GET ${ITEM}:fetchStatus`]);
    expect(sleep).toHaveBeenCalledTimes(2);
  });

  test('waits ten seconds between asks, unless told otherwise', async () => {
    vi.useFakeTimers();
    try {
      const send = answering(
        Response.json({ uploadState: 'IN_PROGRESS' }),
        Response.json({ lastAsyncUploadState: 'SUCCEEDED' }),
      );
      const uploading = uploadBuild(BUILD, '0.17.0', options(send, false));
      await vi.advanceTimersByTimeAsync(9_999);
      expect(send).toHaveBeenCalledTimes(1);
      await vi.advanceTimersByTimeAsync(1);
      await uploading;
      expect(send).toHaveBeenCalledTimes(2);
    } finally {
      vi.useRealTimers();
    }
  });

  test('waits ten minutes at most', async () => {
    const send = vi.fn<typeof globalThis.fetch>(() =>
      Promise.resolve(Response.json({ uploadState: 'IN_PROGRESS', lastAsyncUploadState: 'IN_PROGRESS' })),
    );
    await expect(uploadBuild(BUILD, '0.17.0', options(send))).rejects.toThrow('has not processed the upload');
    expect(send).toHaveBeenCalledTimes(60);
  });

  test('refuses an upload the store did not take, or took another version from', async () => {
    await expect(
      uploadBuild(BUILD, '0.17.0', options(answering(Response.json({ uploadState: 'FAILED' })))),
    ).rejects.toThrow('did not take the upload: FAILED');
    await expect(uploadBuild(BUILD, '0.17.0', options(answering(Response.json({}))))).rejects.toThrow(
      'did not take the upload: no state given',
    );
    await expect(
      uploadBuild(
        BUILD,
        '0.17.0',
        options(answering(Response.json({ uploadState: 'SUCCEEDED', crxVersion: '0.16.2' }))),
      ),
    ).rejects.toThrow('took 0.16.2 from the build of 0.17.0');
  });
});

describe('submitToStore', () => {
  test('uploads the build, then submits it for review', async () => {
    const send = answering(
      Response.json({ publishedItemRevisionStatus: revision('PUBLISHED', '0.16.2') }),
      Response.json({ uploadState: 'SUCCEEDED', crxVersion: '0.17.0' }),
      Response.json({ state: 'PENDING_REVIEW' }),
    );
    expect(await submitToStore(BUILD, '0.17.0', options(send))).toEqual({
      result: 'submitted',
      state: 'PENDING_REVIEW',
    });
    expect(callsOf(send)).toEqual([`GET ${ITEM}:fetchStatus`, `POST ${UPLOAD}`, `POST ${ITEM}:publish`]);
    expect(send.mock.calls[2]?.[1]?.body).toBeNull();
  });

  test('says when the store gives the submission no state', async () => {
    const send = answering(Response.json({}), Response.json({ uploadState: 'SUCCEEDED' }), Response.json({}));
    expect(await submitToStore(BUILD, '0.17.0', options(send))).toEqual({
      result: 'submitted',
      state: 'ITEM_STATE_UNSPECIFIED',
    });
  });

  test('submits nothing for a version the store holds, published or in review', async () => {
    for (const status of [
      { publishedItemRevisionStatus: revision('PUBLISHED', '0.17.0') },
      { submittedItemRevisionStatus: revision('PENDING_REVIEW', '0.17.0') },
    ]) {
      const send = answering(Response.json(status));
      expect(await submitToStore(BUILD, '0.17.0', options(send))).toEqual({ result: 'held' });
      expect(send).toHaveBeenCalledTimes(1);
    }
  });

  test('submits nothing over another version in review', async () => {
    const send = answering(Response.json({ submittedItemRevisionStatus: revision('PENDING_REVIEW', '0.16.2') }));
    await expect(submitToStore(BUILD, '0.17.0', options(send))).rejects.toThrow(
      '0.16.2 is in review: 0.17.0 is not submitted over it',
    );
    expect(send).toHaveBeenCalledTimes(1);
    const unnamed = answering(Response.json({ submittedItemRevisionStatus: { state: 'PENDING_REVIEW' } }));
    await expect(submitToStore(BUILD, '0.17.0', options(unnamed))).rejects.toThrow('another version is in review');
  });

  test('submits over a submission that is no longer in review', async () => {
    const send = answering(
      Response.json({ submittedItemRevisionStatus: revision('REJECTED', '0.16.1') }),
      Response.json({ uploadState: 'SUCCEEDED' }),
      Response.json({ state: 'PENDING_REVIEW' }),
    );
    expect(await submitToStore(BUILD, '0.17.0', options(send))).toEqual({
      result: 'submitted',
      state: 'PENDING_REVIEW',
    });
  });
});
