# Releases

The repository releases two of its packages, each on its own: the Foundry VTT module and the browser extension. Each
has its own versions, tags, changelog and GitHub releases, made by semantic-release from the commits that change it.
The *Release* workflow releases both on every push to `main` (see [](workflow.md)); nothing in a release is done by
hand.

## The release streams

|                    | The module                                                | The browser extension                                         |
| ------------------ | --------------------------------------------------------- | ------------------------------------------------------------- |
| Configuration      | `packages/module/release.config.js`                       | `packages/extension/release.config.js`                        |
| Run by             | `pnpm run release:module`, first                          | `pnpm run release:extension`, second                          |
| Counts commits to  | `packages/module`, `packages/core`                        | `packages/extension`, `packages/setup`, `packages/core`       |
| Tags               | `v<version>`                                              | `extension-v<version>`                                        |
| Changelog          | `CHANGELOG.md`                                            | `packages/extension/CHANGELOG.md`                             |
| Version kept in    | `packages/module/module.json`                             | `packages/extension/package.json`, which its manifests use    |
| Packaged by        | `packages/module/scripts/release/package.ts`              | `packages/extension/scripts/release/package.ts`               |
| GitHub release     | the latest release, with the zip and `module.json`        | a pre-release, with the Chromium zip and the Firefox add-on   |
| Release commit     | `chore(release): <version> [skip ci]`                     | `chore(release): extension <version> [skip ci]`               |

Both streams run from the repository's root, so that each can commit files outside its package, such as the module's
`CHANGELOG.md`. The extension's stream runs after the module's, from the module's release commit if there is one.

### Publishing the module to Foundry VTT

Once the module is released, the *Release* workflow's **Publish to Foundry VTT** job publishes the release to Foundry
VTT's package listing, through its [Package Release API](https://foundryvtt.com/article/package-release-api/), so that
Foundry's Setup screen offers it. It asks the API itself, with `curl`: the package's `id`, the version, its
compatibility and, as its manifest, the manifest of that version alone, the `module.json` attached to its GitHub
release, `https://github.com/Mondarth/EMMA/releases/download/v<version>/module.json`, which names that version's own
zip; its notes are the GitHub release's page. It prints what it sends and what Foundry answers, and fails unless the
answer's `status` is `success`.

It does not use illandril/FoundryVTT-package-release-action, which it first did: that action sends the fetched
manifest's own `manifest` field, EMMA's stable URL on `main` that always gives the newest version, in place of the URL
it is given, so Foundry's listing would have offered every version from a manifest of the newest.

It needs the secret `FOUNDRY_PACKAGE_RELEASE_TOKEN`: the package release token on the module's page on foundryvtt.com
(Edit package, then the release token), which only the package's owner can see. Without it the job fails, after the
GitHub release is made.

The publishing is a workflow of its own, `.github/workflows/publish-to-foundry.yml`, which the *Release* workflow calls.
It can be run by hand too (Actions, *Publish to Foundry VTT*, *Run workflow*) to publish a release made before it
existed, or one whose publishing failed: the latest module release by default, or the version given, and with
**dry-run** ticked Foundry VTT checks the release without publishing it. It checks first that the release attaches a
`module.json`. Only the module's releases are ever published: it tells them by their tags, `v<version>`, never by whether
a release is a pre-release, so the extension's (`extension-v<version>`) are never published, however they are marked. The
browser extension is not a Foundry package, so is not published there.

### Which commits count

A package's releases are made from the commits that change files in its folder, or in the folders of the workspace
packages it depends on (`workspace:` dependencies in its `package.json`, development dependencies included, since a
package's build takes them in). A `fix(core)` commit is released in both packages; a `fix(extension)` commit only in the
extension. A commit that changes both packages is released in both, and appears in both changelogs.

What a package depends on is read from the `package.json` files when semantic-release starts, so a new dependency
between packages counts from then on, with nothing else to change.

Commits that change only files outside every package, such as the root `package.json`, the workflows or the
documentation, are released with neither. That suits the commit types they usually have (`build`, `ci`, `docs`),
which release nothing anyway. A merge commit changes no folder of its own: the commits it merges are counted instead.

The version follows from the commits that count, as in [](workflow.md): `fix` → patch, `feat` → minor, `!` or
`BREAKING CHANGE:` → major, and a runtime dependency's bump, `build(deps)`, → patch (`RELEASE_RULES`, in
`packages/release/src/rules.ts`, which both streams share; their notes show it under Build System). A development
tool's bump, `build(deps-dev)`, releases nothing. A merge to `main` may release the module, the extension, both or neither.

### Why the extension's releases are pre-releases

Copies of the module installed before 0.9.0 find updates at
`https://github.com/Mondarth/EMMA/releases/latest/download/module.json`, GitHub's **latest** release. If an extension
release became the latest, they would find no manifest there. So the extension's releases are always published as
pre-releases, which GitHub never makes the latest. The module's releases stay the latest.

### The extension's store screenshots

Each new version of the extension has its store screenshots taken, after the release, by
`.github/workflows/store-screenshots.yml`: EMMA on a real Foundry VTT setup screen, at the stores' 1280 × 800, built at
the release's tag, so that EMMA's window gives that version. The installation and the catalogue's answers are made up,
so that no real module is pictured (`packages/module/tests/e2e/store/`). They are attached to the extension's GitHub
release, as `screenshot-<n>-<scene>.png`, beside its builds, for the stores' listings (see
`packages/extension/store/`), and the documentation, built after them, shows the newest. A release of the module
alone does not take them.

They can be taken by hand too, at any ref, from the **Store screenshots** workflow's **Run workflow**: they are then
the run's `store-screenshots` artifact, and attached to nothing.

(submitting-the-extension-to-addonsmozillaorg)=
### Submitting the extension to addons.mozilla.org

Each release of the extension submits its Firefox build to addons.mozilla.org (AMO) as a **listed** version, for
Mozilla's review (`scripts/release/package.ts`, `scripts/amo.ts`), with the API key in the `AMO_JWT_ISSUER` and
`AMO_JWT_SECRET` secrets:

1. it sets the add-on's listing from `packages/extension/store/amo-metadata.json` (name, summary, description,
   categories and the rest), which a listed version needs, so the listing is kept, and reviewed, as code;
2. uploads the build on the listed channel, and waits for AMO's automatic validation, a few minutes at most;
3. creates the version, with its licence and the notes to Mozilla's reviewers;
4. attaches the source it is built from, the repository at the release, as Mozilla's reviewers need for a bundled
   build.

The release does **not** wait for the review, which may take days: Mozilla signs the version once it approves it, and
Firefox users get it, and its updates, from AMO. The GitHub release carries the Firefox build unsigned, as submitted.

AMO never takes the same version twice: a release run again for a version AMO holds already submits nothing more. A
submission that fails, such as a build AMO finds invalid, is the release run's error, but the release goes on, so the
version is released everywhere else; submit it by hand from AMO's developer hub, with the build attached to the
release.

### Submitting the extension to the Chrome Web Store

Each release of the extension also submits its Chromium build to the Chrome Web Store's item, for review
(`scripts/release/package.ts`, `scripts/chrome-web-store.ts`), through the store's API (v2):

1. it asks the item's status: a version the store holds already, published or in review, is submitted no more;
2. uploads the build, and waits for the store to process it;
3. publishes it, which submits it for review, to be published once approved, with the visibility the item has.

The release does not wait for the review. Another version still in review is not cancelled for a newer one: the
release says so, and the newer is submitted by hand on the developer dashboard, or by running the release again once
the review is over. A failure is the release run's error, but the release goes on, as with AMO.

The release signs in as the service account linked to the store's publisher (the dashboard's **Account** page), with
no key kept: Google's Workload Identity Federation takes GitHub's own token for the run, from this repository alone,
for an hour's access token with the `chromewebstore` scope (`google-github-actions/auth`). It is set up with these
repository variables, none of them secret:

| Variable                         | What                                                                                         |
| -------------------------------- | -------------------------------------------------------------------------------------------- |
| `CWS_WORKLOAD_IDENTITY_PROVIDER` | The provider's resource name: `projects/<number>/locations/global/workloadIdentityPools/…`   |
| `CWS_SERVICE_ACCOUNT`            | The service account's email                                                                  |
| `CWS_PUBLISHER_ID`               | The publisher's ID, on the dashboard's **Settings** page                                     |
| `CWS_ITEM_ID`                    | The item's ID, the extension's                                                               |

The provider admits this repository alone (its condition `assertion.repository == 'Mondarth/EMMA'`), and only its
tokens may act as the service account (`roles/iam.workloadIdentityUser`, granted to
`principalSet://…/attribute.repository/Mondarth/EMMA`). Without the variables, the Chromium build is released but not
submitted.

### Tags

semantic-release finds a stream's last release by its tags: `v<version>` for the module and `extension-v<version>`
for the extension, and neither format matches the other's tags. The module's tags must stay `v<version>`: the download
links in its manifests are made from them, and the package catalogue reads its versions from its GitHub releases.

## The release tooling: `packages/release`

semantic-release reads every commit on the branch, whichever package it changes. `@mondarth/emma-release`, a package of
the workspace, holds the plugin wrappers the release configurations use to keep each stream to its own commits. It is
release tooling, not part of any release: its own commits count towards neither stream.

`packageFolders(root, folder)`
: The folders whose commits make up a package's releases: the package's own and those of the workspace packages it
  depends on, directly or through others, sorted.

`onlyCommitsTo(folders, plugin)`
: Wraps a plugin so that each of its steps is told only of the commits that change the folders. The configurations
  wrap the three plugins that read the commits: `@semantic-release/commit-analyzer` (the version),
  `@semantic-release/release-notes-generator` (the notes and changelog) and `@semantic-release/github` (the comments
  and labels it leaves on the issues and pull requests a release closes). It reads which files each commit changes
  with one `git diff-tree`.

`asPrerelease(plugin)`
: Wraps a plugin so that it is told the release is a pre-release, and not on the main release branch.
  `@semantic-release/github` decides from the branch alone whether a release is a pre-release and whether it is the
  latest, so wrapped it publishes a pre-release that is never the latest.

A wrapped plugin is an inline plugin: the wrapper loads the plugin's module and gives the configuration the plugin's
steps, each wrapped. As semantic-release reads a plugin's steps when it reads the configuration, the configuration
awaits the wrappers:

```js
const FOLDERS = packageFolders(path.resolve(import.meta.dirname, '../..'), 'packages/extension');

export default {
  plugins: [
    await onlyCommitsTo(FOLDERS, ['@semantic-release/commit-analyzer', { preset: 'conventionalcommits' }]),
    await asPrerelease(await onlyCommitsTo(FOLDERS, ['@semantic-release/github', { assets: [] }])),
  ],
};
```

In the release's log, a wrapped plugin is named for the plugin and what the wrappers do, such as
`@semantic-release/github, on packages/core, packages/extension, packages/setup, as a pre-release`, and
`onlyCommitsTo` says how many of the commits count.

The package's tests run semantic-release itself, in throwaway repositories, and the real `@semantic-release/github`
against a local stand-in for GitHub's API. Its tests also check both release configurations: their tags, the folders
they count, and that the extension's stream changes only the extension's files.

### Why not semantic-release-monorepo or multi-semantic-release

semantic-release-monorepo counts only the commits to a package's own folder, so a fix to the shared code would release
neither package that is built from it. multi-semantic-release follows the dependencies between packages, but only by
releasing them: the shared packages would need versions and tags of their own, and it rewrites `workspace:` ranges to
versions while it releases. Wrapping the plugins keeps the repository's existing tags and releases only what is
published.

## Adding a package to the releases

1. Give the package a `release.config.js`, from the extension's: its folders from `packageFolders`, a tag format that
   matches no other stream's tags, its own changelog, and a `failTitle` of its own for `@semantic-release/github`, so
   that each stream reports a failing release in an issue of its own.
2. Before its first release, tag the commit to count its commits from, such as `git tag <name>-v0.0.0 <commit>`.
   Otherwise its first release is `1.0.0` and counts every commit before it.
3. Add a `release:<name>` script to the root `package.json`, and a step that runs it to the *Release* workflow, after
   the others, with an `id` whose `version` output the later jobs check.
4. Add its configuration to `packages/release/tests/configs.test.ts`.

## Trying a release locally

The packaging scripts can be run on their own, from the repository's root:

- `node packages/module/scripts/release/package.ts <version>` stamps, builds and zips the module; discard its changes
  to `packages/module/module.json` afterwards.
- `node packages/extension/scripts/release/package.ts <version>` stamps, builds and packages the extension into
  `packages/extension/releases/`, unsigned unless `AMO_JWT_ISSUER` and `AMO_JWT_SECRET` are set; discard its change to
  `packages/extension/package.json` afterwards.

`pnpm --filter @mondarth/emma-release test` runs the release tooling's tests.
