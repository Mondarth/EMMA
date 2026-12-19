# Documentation

EMMA's documentation is three sets, each set up by `@mondarth/create-docs`
([Mondarth/docs](https://mondarth.github.io/docs/developer/create-docs/)), written in [MyST Markdown](https://mystmd.org)
and built with mystmd, Mondarth's site template, renderer and plugins, in the Mondarth toolchain image
(`ghcr.io/mondarth/myst`). Nothing but Docker is needed on the host.

| Set | Folder | Published |
| --- | --- | --- |
| `emma/module` | `packages/module/docs/` | to [docs.mondarth.com](https://docs.mondarth.com/emma/module/latest/), at each release of the module (`v*`), or by hand |
| `emma/extension` | `packages/extension/docs/` | to [docs.mondarth.com](https://docs.mondarth.com/emma/extension/latest/), at each release of the extension (`extension-v*`), or by hand |
| `emma/developer` | `docs/` | to this repository's GitHub Pages, at each push to `main` that changes it |

The module's guide is how EMMA is used in a world, and where to get help; the extension's, EMMA on the setup screen.
This guide is for EMMA's developers. The pages the guides had here (`usage`, `help`, `extension`, `alpha`) are now pages
that send the reader on to docs.mondarth.com, where released versions of EMMA link them.

## Building and previewing

```sh
pnpm docs:module:build      # packages/module/docs/_build/html
pnpm docs:extension:build   # packages/extension/docs/_build/html
pnpm docs:developer:build   # docs/_build/html
pnpm docs:<set>:dev         # live preview on http://localhost:8000
```

A warning from mystmd, or anything Mondarth's renderer cannot render, fails a build. The extension's guide shows its store screenshots, which are not kept in the repository: each
release of the extension takes them, and attaches them to its GitHub release (see [](releases.md)). Its prepare
script, `docs:extension:prepare` (`scripts/docs/fetch-screenshots.sh`), fetches the newest, with the GitHub CLI signed
in: the set's build and its workflow run it first.

## Publishing

Each set's workflow (`.github/workflows/docs-emma-<set>.yml`) builds it on each pull request that changes it, and
publishes it: a public set at each release of its package, with its key, the repository's secret
`MONDARTH_DOCS_KEY_EMMA_MODULE` or `MONDARTH_DOCS_KEY_EMMA_EXTENSION`; and by hand (**Actions**, the set's workflow,
**Run workflow**), any versions, from any branch, tag or commit, to correct a version's documentation after its
release. `pnpm docs:<set>:check` checks a set's setup.

## The toolchain

The toolchain image is Mondarth/docs', at its major version: `docker compose -f <folder>/compose.yaml pull` fetches its
newest. A set's `myst.yml` is its own: its title and its contents (`project.toc`), each page listed, the first its
home; a page left out is not built, and one listed as `hidden: true` is built but kept out of the contents, as the
pages that have moved are. Substitutions, such as the developer guide's abbreviations (LSP, HMR), are in the set's manifest,
`mondarth-docs.json`. `pnpm exec create-docs --dir <folder>` brings a set's generated files up to date.
