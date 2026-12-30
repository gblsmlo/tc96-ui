# ui

`@tc96/ui` is the published design system (ADR 0016): tokens, a DOM-free core, the web primitives and patterns and the published blocks (ADR 0044), built from the private workspace packages into `dist/ui` and published to npm, MIT, public. It has no root entry. The `native` entry is a pilot (phase 5, ADR 0035).

## Map

- `src/tokens/index.ts`: the `tokens` entry, every preset of `@tc96/themes` keyed by name, `presetTokens` and `defaultPresetName`.
- `src/core/index.ts`: the `core` entry, re-exports of the DOM-free and React-free parts of `@tc96/core` (contracts, vocabulary, composer query, helpers but `clipboard`).
- `src/web/index.ts`: the `web` entry, `export *` of every web primitive and of the patterns aggregate (`@tc96/patterns`). `webBarrelModules()` in `scripts/ui-package.ts` is the list it must hold; `scripts/ui-barrel.ts` finds a name two of its modules export, which `export *` would drop without an error.
- `src/native/index.ts` and `src/native/themes.ts`: the `native` and `native/themes` entries, re-exports of `@tc96/native`; `native/theme.css` is copied from `packages/native/src/theme.css`.
- The other web entries have no file here: `scripts/ui-package.ts` maps `web/primitives/<item>` to each `packages/primitives/ui.manifest.json` item (an item of several modules without an index gives one entry per module) and `web/patterns/<folder>` to each barrel the patterns aggregate re-exports, plus `web/patterns` for the aggregate. `web/blocks/<index>` is each index of `publishedBlocks`, from `packages/blocks/src/<index>/index.ts`; `web` never re-exports a block. `blockChunks()` builds each published block as a file of its own in `dist/ui/chunks/blocks`, with no subpath, so an index only re-exports and an app pays for the block it imports.
- `scripts/build-ui.ts` (`bun run ui:build`): refuses to build when `src/web/index.ts` differs from `webBarrelModules()` or two of its modules export the same name; tsdown bundles every entry with its `.d.ts` into `dist/ui`, with `@tc96/*` inlined and every npm package external, shared code in `dist/ui/chunks`; a chunk that holds a `'use client'` module starts with the directive. It then writes `dist/ui/package.json` (exports from `packageExports()`, dependency versions from the bundled packages' `package.json`), `tokens.css` and `web/styles.css` compiled by Tailwind, and `web/theme.css`, the example stylesheet (`apps/example/packages/ui/src/styles.css`) without its imports and with `@source` on the built files.
- `package.json` holds the name, the version changesets bumps (`bun run ui:version`), which `packages/registry/src/build-registry.ts` also gives to `@tc96/cli`, and the description; `prepublishOnly` refuses a publish from this folder.

## Dependents

- `scripts/test-consumer-package.ts` (`bun run test:consumer:package`, job `package` of `tooling.yml`): packs `dist/ui` with `bun pm pack`, installs it in an app outside the repo, typechecks every entry and bundles `Button` and `CalendarView` from `web`, one pattern subpath, `core`, `tokens` and `web/styles.css`; it also bundles `Button` alone from `web`, from `web/primitives/button` and everything from `web`, and fails unless the first stays within 10% of the second and under 5% of the third. One login, one dialog, one chat screen, one collection per group of Data and one record page, each from its index, must bundle no Plate, Yjs or React Flow and stay under a size limit in gzip.
- `scripts/test-consumer-native.ts` (`bun run test:consumer:native`, job `package` of `tooling.yml`): installs the packed `dist/ui` in an Expo app outside the repo, typechecks it, bundles it for Android and iOS and checks that Uniwind compiled the classes of the package.
- `scripts/ui-barrel.test.ts` (`bun test scripts/ui-barrel.test.ts`): the `web` barrel lists `webBarrelModules()` and no two of its modules export the same name.
- `scripts/pack-check.ts ui` (`bun run ui:pack:check`): the tarball holds only built files, every export target exists and nothing the core entry loads imports a package.
- `scripts/verify-public-api.ts` (`bun run public-api:check`): the export keys of `dist/ui/package.json` match `docs/architecture/ui-package-exports.json`.
- `.github/workflows/publish.yml`: started by a version change on `main` or by hand, tests both packages and runs `npm publish --provenance` from `dist/ui`, then from `dist/cli`.

## Invariants

- `src/core` imports only `@tc96/core` (and `@tc96/themes` data), never React, React Native, the DOM modules `@tc96/core/helpers/clipboard` and `@tc96/core/property-tone`, nor `primitives`, `patterns` or `blocks` (`bun run lint`, layer `package-core`); `core:check` compiles it without DOM types (INV-1, INV-3).
- `src/tokens` imports only `@tc96/themes` and `@tc96/tokens` (`bun run lint`, layer `package-tokens`).
- `src/web` imports only `@tc96/primitives` and `@tc96/patterns` (`bun run lint`, layer `package-web`).
- `src/native` imports only `@tc96/native` (`bun run lint`, layer `package-native`), and nothing `native/index.js` loads imports React DOM or Base UI (`ui:pack:check`, INV-2). `bun run native:typecheck` compiles it; the root `typecheck` leaves it out.
- No workspace package imports `@tc96/ui`; `bun run lint` rejects it.
- Removing or renaming an entry is a breaking change: `public-api:check` fails until `docs/architecture/ui-package-exports.json` is recorded again (`bun run public-api:check --record`), and the changeset is a major.
- The published `package.json` names no `@tc96/*` package; `react`, `react-dom`, `@base-ui/react` and `@thesvg/icons` are peers, `react-native`, `uniwind` and `@rn-primitives/checkbox` optional peers.

## Verify

```bash
bun test scripts/ui-barrel.test.ts
bun run ui:build
bun run ui:pack:check
bun run test:consumer:package
bun run test:consumer:native
bun run public-api:check
bun run lint
bun run core:check
```
