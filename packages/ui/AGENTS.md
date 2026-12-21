# ui

`@tc96/ui` is the published design system (ADR 0016): tokens, a DOM-free core and the web primitives and patterns, built from the private workspace packages into `dist/ui` and published to npm, MIT, public. It has no root entry and no `native` entry yet (phase 5).

## Map

- `src/tokens/index.ts`: the `tokens` entry, every preset of `@tc96/themes` keyed by name, `presetTokens` and `defaultPresetName`.
- `src/core/index.ts`: the `core` entry, re-exports of the DOM-free and React-free parts of `@tc96/core` (contracts, vocabulary, composer query, helpers but `clipboard`).
- The web entries have no file here: `scripts/ui-package.ts` maps `web/primitives/<item>` to each `packages/primitives/ui.manifest.json` item (an item of several modules without an index, `chat`, gives one entry per module) and `web/patterns/<folder>` to each barrel the patterns aggregate re-exports, plus `web/patterns` for the aggregate.
- `scripts/build-ui.ts` (`bun run ui:build`): tsdown bundles every entry with its `.d.ts` into `dist/ui`, with `@tc96/*` inlined and every npm package external, shared code in `dist/ui/chunks`; a chunk that holds a `'use client'` module starts with the directive. It then writes `dist/ui/package.json` (exports from `packageExports()`, dependency versions from the bundled packages' `package.json`), `tokens.css` and `web/styles.css` compiled by Tailwind, and `web/theme.css`, the example stylesheet (`apps/example/packages/ui/src/styles.css`) without its imports and with `@source` on the built files.
- `package.json` holds the name, the version changesets bumps (`bun run ui:version`) and the description; `prepublishOnly` refuses a publish from this folder.

## Dependents

- `scripts/test-consumer-package.ts` (`bun run test:consumer:package`, job `package` of `tooling.yml`): packs `dist/ui` with `bun pm pack`, installs it in an app outside the repo, typechecks every entry and bundles one primitive, one pattern, `core`, `tokens` and `web/styles.css`.
- `scripts/pack-check.ts ui` (`bun run ui:pack:check`): the tarball holds only built files, every export target exists and nothing the core entry loads imports a package.
- `scripts/verify-public-api.ts` (`bun run public-api:check`): the export keys of `dist/ui/package.json` match `docs/architecture/ui-package-exports.json`.
- `.github/workflows/publish-ui.yml`: started by hand, builds, tests the tarball and runs `npm publish --provenance` from `dist/ui`.

## Invariants

- `src/core` imports only `@tc96/core` (and `@tc96/themes` data), never React, React Native, the DOM modules `@tc96/core/helpers/clipboard` and `@tc96/core/property-tone`, nor `primitives`, `patterns` or `blocks` (`boundaries:check`, layer `package-core`); `core:check` compiles it without DOM types (INV-1, INV-3).
- `src/tokens` imports only `@tc96/themes` (`boundaries:check`, layer `package-tokens`).
- No workspace package imports `@tc96/ui`; `boundaries:check` rejects it.
- Removing or renaming an entry is a breaking change: `public-api:check` fails until `docs/architecture/ui-package-exports.json` is recorded again (`bun run public-api:check --record`), and the changeset is a major.
- The published `package.json` names no `@tc96/*` package; `react`, `react-dom`, `@base-ui/react` and `@thesvg/icons` are peers, `react-native` an optional peer.

## Verify

```bash
bun run ui:build
bun run ui:pack:check
bun run test:consumer:package
bun run public-api:check
bun run boundaries:check
bun run core:check
```
