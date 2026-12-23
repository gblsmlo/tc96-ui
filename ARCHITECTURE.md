# Architecture

Status: draft · Applies to: monorepo cut by UI layer

This repository is a UI library cut by layer, not by business capability. The capability rules (`ARCH-*` of `docs/foundations/feature-architecture.md`) do not govern it ([decision 0001](docs/decisions/0001-harness-docs-scope-for-a-ui-library.md), `AGENTS.md` § "Not applicable here"). The rules this repository has are the ones its scripts and lint check, listed under "Enforcement", and those under "Checked in review".

Which doc governs which decision: [docs/index.md](docs/index.md). Apps, packages and folders: [docs/STRUCTURE.md](docs/STRUCTURE.md). Where new code goes: [docs/architecture/layer-decision-map.md](docs/architecture/layer-decision-map.md).

## Layers

A layer may import only the layers on its right. The allowed imports are the `import/no-restricted-paths` zones of `bunfig.toml`; the same direction is declared in each `packages/*/package.json`.

| Layer | Workspace | May import |
|---|---|---|
| `utils` | `packages/utils` | nothing |
| `core` | `packages/core` | nothing |
| `ui` (primitives) | `packages/primitives` | `utils`, `core` |
| `patterns` | `packages/patterns` | primitives, `utils`, `core` |
| `blocks` | `packages/blocks` | patterns, primitives, `utils`, `core` |
| `tokens` | `packages/tokens` | nothing |
| `themes` | `packages/themes` | `tokens` |
| `registry` | `packages/registry` | `themes` |

```text
utils, core  →  primitives  →  patterns  →  blocks
```

Facts that complete the direction (`bunfig.toml`):

- `@tc96/ui` is the published facade and sits outside this chain. Its three entries are layers of their own: `tokens` imports only `themes`; `core` imports only `core` and `themes`; `web` imports only primitives and patterns. No workspace imports `@tc96/ui`: any such import fails.
- `utils`, `core` and the `tokens` and `core` entries of `@tc96/ui` are React-free; React, Base UI and React Native imports fail there.
- `@xyflow/react` is imported only inside `packages/patterns/src/flow/canvas`.
- The import graph of the linted files has no cycle. Side-effect imports (`import './x'`), type-only imports and cycles closed by `import()` are not reported.

### Checked in review

Where a file lives is an architecture decision; no script checks these:

- A block holds no copy of a pattern or a primitive: `BLOCK-04` ([docs/foundations/blocks.md](docs/foundations/blocks.md)).
- UI does not live under a `components/ui/` folder of `packages/patterns`; primitives live in `packages/primitives/src/components`.
- An import of a primitive names a module of `packages/primitives/ui.manifest.json`.

No script checks these either: theme overrides on COSS components and `composition.graph.json` graphs are reviewed by hand; accessibility is owned by the Storybook a11y addon in `storybook:test`.

Consumers sit above the layers and are never imported by them:

- `apps/storybook` imports the layers from source to develop and test them.
- `apps/example` imports `@tc96/ui`. The consumer tests copy it, install the packed `@tc96/ui` and the packed `@tc96/cli`, and run `tc96 add` in the copy (`apps/example/README.md`).
- `apps/docs` is the docs site and imports no workspace package.
- A template app (`apps/saas-crm`, `apps/lawtech-office`, `apps/fintech-finance`, `apps/fintech-household`) imports `@tc96/ui/web` and `@tc96/blocks`, as a consumer does ([docs/TEMPLATES.md](docs/TEMPLATES.md)).

`packages/registry` builds the CLI. It reads the sources of primitives, patterns and blocks by path and writes the registry and `cli.js` into `dist/cli` (`packages/registry/src/build-registry.ts`). The CLI installs blocks and themes; primitives and patterns reach a consumer only through `@tc96/ui` ([docs/architecture/installation-contract.md](docs/architecture/installation-contract.md)).

## Enforcement

| Rule | Checked by | Command |
|---|---|---|
| Layer import direction, React-free layers, `@xyflow/react` only in `patterns/flow/canvas`, no import of `@tc96/ui`, no DOM module in the `core` entry of `@tc96/ui`, no cycle, no `@/` alias | `bun lint`, `bunfig.toml` | `bun run lint:ci` |
| `core` compiles without DOM types | `packages/core/tsconfig.core.json` | `bun run core:check` |
| A template app imports no layer below `@tc96/blocks` and no other workspace by path | `bun lint`, `bunfig.toml` `[[lint.overrides]]` | `bun run lint:ci` |
| The graphs of a template name the blocks its pages import, and its routes; no page mounts `AppShell` or imports another page | `scripts/check-templates.ts` | `bun run templates:check` |
| Types, build and browser tests of the template apps | Vite, Vitest browser mode | `bun run templates:typecheck`, `templates:build`, `templates:test` |
| Types of the packages and scripts | `tsc --noEmit` on `tsconfig.json` | `bun run typecheck` |
| The primitives folder and `ui.manifest.json` list the same files | `scripts/check-coss.ts` | `bun run ui-registry:check` |
| Status, priority, property labels and icons come from the vocabulary | `scripts/check-vocabulary.ts`, `scripts/vocabulary-exceptions.json` | `bun run vocabulary:check` |
| Dates are formatted only by `formatDate` of `@tc96/core/helpers/date` | `scripts/check-dates.ts`, `scripts/date-exceptions.json` | `bun run dates:check` |
| A data domain block is a React-free definition, a parts map and a thin component that mounts `Collection` | `scripts/check-domains.ts`, `scripts/domain-exceptions.json` | `bun run domains:check` |
| The name, number, folder, story, graph and imports of a block follow `BLOCK-*` | `scripts/check-blocks.ts`, `scripts/block-exceptions.json` | `bun run blocks:check` |
| Agent skills name no Storybook, need no checkout, link to existing files and have valid frontmatter | `scripts/check-skills.ts` | `bun run skills:check` |
| The generated theme CSS of `apps/example` matches the presets | `packages/themes/scripts/build-themes.ts --check` | `bun run themes:check` |
| Public exports of the patterns and blocks, and the export keys of `@tc96/ui`, do not shrink against the recorded baselines | `scripts/verify-public-api.ts`, `docs/architecture/public-api-exports.json`, `docs/architecture/ui-package-exports.json` | `bun run public-api:check` |
| The `dist/cli` tarball holds the expected files and depends on no private package | `scripts/pack-check.ts` | `bun run pack:check` |
| The `dist/ui` tarball holds only built files, has no root entry, and its `core` entry imports no package | `scripts/pack-check.ts ui` | `bun run ui:pack:check` |
| The packed `@tc96/ui` installs, typechecks and bundles in an app outside the repository | `scripts/test-consumer-package.ts` | `bun run test:consumer:package` |
| The packed CLI installs every block in the example consumer and refuses primitives and patterns | `scripts/test-consumer-registry.ts` | `bun run test:consumer:registry` |
| Unit tests of each layer | `bun test --isolate` | `bun run test` |
| Formatting | `bun fmt`, `bunfig.toml` | `bun run format:check` |
| Lint: `scripts`, `packages/*/src`, `packages/themes/scripts`, the template apps | `bun lint`, `bunfig.toml` | `bun run lint:ci` |

Where each runs:

- Pre-push hook: `bun run ci:static` (`lefthook.yml` extends `node_modules/@tc96/ci-kit/hooks/lefthook.yml`). It runs `ui-registry:check`, `vocabulary:check`, `dates:check`, `domains:check`, `blocks:check`, `templates:check`, `skills:check`, `themes:check`, `core:check` and `typecheck`. The `ci:affected` step only echoes a skip message.
- Pre-commit hook: `bun run ci:staged`, which formats and lints the staged files.
- `.github/workflows/tooling.yml`, job `static`, on every pull request: `ui-registry:check`, `core:check`, `typecheck`, `format:check`, `lint:ci`, `storybook:typecheck`, `storybook:lint`, `build`, `ui:build` and `public-api:check`. Job `package`: `test:consumer:package` and `ui:pack:check`.
- `.github/workflows/tooling.yml`, job `release`, on a `chore/release-*` branch or by hand: `build`, `test:consumer:registry`, `test:consumer:ssr`, `bench:views` and `pack:check`.
- `.github/workflows/unit.yml`, every pull request: `test:helpers`, `test:primitives`, `test:patterns`, `test:blocks` and `test:registry`. `test:themes` is not in it.
- `.github/workflows/templates.yml`, every pull request, `templates:check` with its tests, and one job per template app: typecheck, build and browser tests.
- `.github/workflows/storybook.yml`: the story tests and the Storybook and docs builds, only on a `chore/release-*` branch or by hand.
- `.github/workflows/publish-ui.yml` and `publish.yml`: the publish gates (`test:consumer:package`, `ui:pack:check`, `public-api:check`; `typecheck`, `test`, `pack:check`).
- `vocabulary:check`, `dates:check`, `domains:check`, `blocks:check`, `skills:check` and `themes:check` run in the pre-push hook and in `bun run check`, and in no workflow.

## Decisions in force

| Decision | Doc |
|---|---|
| Layers and where a new piece goes | [Layer decision map](docs/architecture/layer-decision-map.md) |
| Blocks above patterns, one use case per number | [ADR 0019](.specs/adr/0019-blocks-foundation.md) |
| `@tc96/ui` is the published package; the CLI installs blocks and themes | [ADR 0016](.specs/adr/0016-multiplatform-package.md), [Installation contract](docs/architecture/installation-contract.md) |
| Test levels | [Testing](docs/foundations/testing.md); this project's: [docs/TESTING.md](docs/TESTING.md) |
| Accessibility target | [Accessibility](docs/foundations/accessibility.md) |
| Performance indicators | [Performance](docs/foundations/performance.md) |
| How docs are written and changed | [Documentation](docs/README.md) |
| Decisions taken since | [docs/decisions/](docs/decisions/README.md) |
