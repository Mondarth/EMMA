/**
 * semantic-release configuration for the browser extension, run from the repository's root by the release workflow
 * (`pnpm run release:extension`), after the module's release.
 *
 * Versions follow SemVer from the Conventional Commits history, as the module's do. Only the commits that change the
 * extension, or the workspace packages it is built from (the setup screen's code and the shared code), count towards
 * its releases (see docs/developers/releases.md).
 *
 * Each release is a GitHub pre-release, so that the latest release stays the module's: EMMA modules before 0.9 find
 * their updates through `releases/latest/download/module.json`.
 */
import path from 'node:path';

import { asPrerelease, NOTE_TYPES, onlyCommitsTo, packageFolders, RELEASE_RULES } from '@mondarth/emma-release';

/** The folders whose commits make up the extension's releases. */
const FOLDERS = packageFolders(path.resolve(import.meta.dirname, '../..'), 'packages/extension');

/** Where the packaging script leaves the builds to attach to the release. */
const RELEASES = 'packages/extension/releases';

export default {
  branches: ['main'],
  tagFormat: 'extension-v${version}',
  plugins: [
    await onlyCommitsTo(FOLDERS, [
      '@semantic-release/commit-analyzer',
      { preset: 'conventionalcommits', releaseRules: RELEASE_RULES },
    ]),
    await onlyCommitsTo(FOLDERS, [
      '@semantic-release/release-notes-generator',
      { preset: 'conventionalcommits', presetConfig: { types: NOTE_TYPES } },
    ]),
    ['@semantic-release/changelog', { changelogFile: 'packages/extension/CHANGELOG.md' }],
    // Stamps the version into package.json, builds, and packages the builds into packages/extension/releases.
    // Afterwards, hands the version to the later jobs of the release workflow.
    [
      '@semantic-release/exec',
      {
        prepareCmd: 'node packages/extension/scripts/release/package.ts ${nextRelease.version}',
        successCmd: 'echo "version=${nextRelease.version}" >> "$GITHUB_OUTPUT"',
      },
    ],
    [
      '@semantic-release/git',
      {
        assets: ['packages/extension/CHANGELOG.md', 'packages/extension/package.json'],
        message: 'chore(release): extension ${nextRelease.version} [skip ci]\n\n${nextRelease.notes}',
      },
    ],
    await asPrerelease(
      await onlyCommitsTo(FOLDERS, [
        '@semantic-release/github',
        {
          assets: [
            {
              path: `${RELEASES}/emma-extension-chromium-v*.zip`,
              label: 'Chromium extension, for the Chrome Web Store',
            },
            {
              path: `${RELEASES}/emma-extension-firefox-v*.zip`,
              label: 'Firefox extension, as submitted to addons.mozilla.org, unsigned',
            },
          ],
          releaseNameTemplate: 'EMMA browser extension <%= nextRelease.version %>',
          releaseBodyTemplate:
            'The browser extension that brings EMMA to Foundry VTT’s setup screen. See ' +
            '[installing the browser extension](https://docs.mondarth.com/emma/extension/latest/extension.html).\n\n' +
            '<%= nextRelease.notes %>',
          successComment:
            ':tada: This <%= issue.pull_request ? "pull request" : "issue" %> is included in the browser extension’s ' +
            '[<%= nextRelease.version %>](https://github.com/Mondarth/EMMA/releases/tag/<%= nextRelease.gitTag %>).',
          failTitle: 'The automated release of the browser extension is failing',
        },
      ]),
    ),
  ],
};
