# AGENTS.md

UI library in a Bun monorepo: `@tc96/ui` (tokens, core and web entries, with the published blocks of `docs/BLOCKS.md`) and the `@tc96/cli` that installs blocks and themes as source with `tc96 add`.

## Before you create or change anything
1. Read this file, then the foundation of the layer you will touch (`docs/foundations/primitives.md`, `patterns.md` or `blocks.md`), the decisions of the owner (`docs/PATTERNS.md`, `packages/patterns/src/records/README.md` § 12, `docs/BLOCKS.md`) and the tests of the component.
2. Find the row of what you are deciding in `docs/index.md` and read that doc in full.
3. Create only what the person asked for. An extra story, example, variation, test or file is a question first.
4. The rule wins over the code around it. Code that breaks a rule is never a model: do not copy it, say where it is.
5. A rule that is missing or wrong is fixed in its doc, in the same change. Do not add a check script unless the person asks.

## Guardrails
One line each; the rule and its reason are in the doc named.

Blocks (`docs/foundations/blocks.md`):
- A block is a real use case with mock data, a reference to read and build with the patterns, never to install (`BLOCK-01`, `BLOCK-32`). A new one is only a story. It applies patterns to one entity.
- A block has no test: no `play`, no hidden test story, no story of a state or a behavior, no unit test that renders it (`BLOCK-20`). Those are tested in Patterns.
- Call a block by its id, `tasks-2`, never by its title. The number is permanent (`BLOCK-07` to `BLOCK-09`).
- A block never imports another block, never copies a pattern and never restyles its parts (`BLOCK-03`, `BLOCK-04`, `BLOCK-15`). What is missing goes into the pattern.
- A block never fetches, stores, or reads a route or a session (`BLOCK-12`).

Patterns and primitives (`docs/foundations/patterns.md`, `docs/foundations/primitives.md`):
- A fix goes in the layer that owns the problem, and only there; a block or an app never works around a pattern (`PATTERN-06`).
- A layer imports only the layers before it: primitives, patterns, blocks.
- A pattern has no domain and no mocked data. Its behavior, states and measures are tested in its own stories and unit tests.
- A label, an icon of a property or a status comes from the vocabulary, and a date from `formatDate`; neither is written by hand.
- A pattern story shows its render and the parts it composes. The fixtures hold sample data, never a component (`docs/STORYBOOK.md`).

Collections (`docs/foundations/data-flow.md`, `DF-16`):
- A change goes to memory, then to local storage; saving sends it to the server.

Interface, in every layer (owner, 2026-12-28; the rule is this line):
- A screen says each fact once. Before adding a badge, a count, a label, a text or an icon, check that the title, the rows or a control beside it do not already say it: a section whose rows show which methods are set up takes no "On" badge in its title. The reader stops trusting which of two places is the true one, and each copy is one more thing to keep in step.

## Commands
- Install: `bun install`
- Storybook: `bun run storybook` · React Native Storybook, on a phone: `bun run storybook:native` · Docs site: `bun run docs:dev`
- Scoped tests: `bun run test:scope <pattern>`, `bun run test:primitive <name>` (`--dark` for the dark theme), or the script of the layer: `test:helpers`, `test:primitives`, `test:patterns`, `test:blocks`, `test:themes`, `test:registry`, `test:native` (Jest)
- Story tests of what the branch changed, as CI runs them: `bun run stories:affected` (`--list` only names the folders)
- Typecheck: `bun run typecheck`, and `bun run native:typecheck` for React Native · Core without DOM: `bun run core:check`
- Static checks: `bun run ci:static` · Full gate: `bun run check` (slow; CI runs its parts across `.github/workflows/`)
- Consumer tests: `bun run test:consumer:registry`, `bun run test:consumer:ssr`
- Never run plain `bun test` at the root. The scripts run unit tests with `bun test --isolate`, and patterns run folder by folder through `scripts/test-patterns.ts`.

## Conventions
- TypeScript monorepo; Bun is the package manager and runner: install,
  scripts, tests. No npm, yarn or pnpm.
- Use the scripts in `package.json`. If a script you need does not exist,
  stop and say so.
- `bun install` keeps its cache: never clear it, use `--force` or reinstall
  from scratch without being asked.
- Product decisions are ADRs in `.specs/adr/`. `docs/decisions/` holds only the harness adoption records the tc96 audit reads.

## Gotchas
- `apps/example` is never installed in place and stays outside the root typecheck. The consumer tests copy it to a temporary folder (`apps/example/README.md`).
- `packages/ui` publishes from `dist/ui`: run `bun run ui:build`, then publish from there. Its `prepublishOnly` exits 1 on purpose, so publishing from `packages/ui` fails.
- `docs/architecture/public-api-exports.json` and `docs/architecture/ui-package-exports.json` are baselines. Only `bun run public-api:check --record` writes them (`scripts/verify-public-api.ts`).

## Testing
- Before a task is done: the scoped test script of the layer you touched, and `bun run typecheck`.
- Level and writing rules: `docs/TESTING.md`.

## Boundaries
- Always: the versions and compiler options of `docs/REQUIREMENTS.md`; changing one is a decision record.
- Ask first: adding a production dependency; changing a public export of `@tc96/ui` (`docs/architecture/public-api-baseline.md`).
- Never: commit secrets; edit generated files (`apps/example/packages/ui/src/themes/presets.css` comes from `bun run themes:build`; `dist/` comes from the build scripts); publish from a laptop.

## Commits and PRs
- Conventional Commits with a scope, `!` for a breaking change: `feat(registry)!: install only blocks and themes from the CLI (#884)`.
- The PR title is a Conventional Commits header.

## Not applicable here
This repo is cut by UI layer (primitives → patterns → blocks, `docs/architecture/layer-decision-map.md`), not by business capability, and has no server. These installed docs stay unchanged but do not govern it ([decision 0001](docs/decisions/0001-harness-docs-scope-for-a-ui-library.md) and [decision 0002](docs/decisions/0002-no-bdd-and-no-capability-layer.md) (no BDD, no capability layer)):
- `docs/DATA.md`: server-side stores; there is no database.
- `docs/STORAGE.md`: client storage registry; the library keeps none.
- `docs/OPERATIONS.md`: environments, deploy and rollback of a running app; this repo publishes npm packages.
- `docs/foundations/data-flow-bff.md`: a client app as BFF; there is no server.
- `docs/foundations/data-flow-monorepo.md`: contracts and use-cases in capability packages; `packages/core` holds shared contracts and helpers, not capabilities.
- `docs/foundations/schema-first.md`: schemas of a capability (contract, table, request input); there are no capabilities or tables.
- `docs/foundations/bdd.md`: feature files and acceptance examples; the project has no BDD.
- `docs/stack/typescript/cucumber.md`: runs those feature files; not used.
- `docs/stack/typescript/tanstack-router.md`: the library has no router; no workspace uses it.
- `docs/capabilities/`: the capability catalog; there are no business capabilities.
- `docs/foundations/feature-architecture.md`, `feature-architecture-example.md`, `feature-architecture-mental-model.md`: architecture cut by capability.

## Which source wins
When two sources disagree, the higher one wins:
1. The person, in the chat.
2. Hooks and permissions.
3. This project's foundation (`docs/foundations/`), on what it defines, local changes included.
4. This project's stack guides (`docs/stack/`), maps, capability docs and specs: the more specific wins (`docs/README.md` § 3).
5. A skill or agent procedure, and the tc96 plugin's tool guides and skill rule catalogs.
6. Reference material and the plugin's own copy of a foundation.

A skill whose rules differ from this project's foundation (another major version, or a rule listed in `local-changes`) follows the project and reports the difference.

## References
- Start here, which doc governs which decision: `docs/index.md`
- Product decisions (ADRs): `.specs/adr/`
- Feature specs: `.specs/<feature>/`
- Where new code goes (primitive, pattern or block): `docs/architecture/layer-decision-map.md`
- Primitives and patterns (what each one is, what it owns, contract): `docs/foundations/primitives.md`, `docs/foundations/patterns.md`; to audit a primitive or its tests: the `primitive-audit` and `primitive-test-audit` skills
- Blocks (what one is, its name, its architecture): `docs/foundations/blocks.md`; categories and exceptions: `docs/BLOCKS.md`
- What the owner decided for each pattern: `docs/PATTERNS.md`
- Showing or editing one record (`RecordGroup`, `RecordPreview`, `RecordDialog`: which one, schema or parts, package or block): `packages/patterns/src/records/README.md`
- Using the packages: `docs/consumers.md` · The CLI: `docs/cli.md`
- Architecture (layers, direction, boundaries): `ARCHITECTURE.md`
- Frontend map (layers, placement, state): `docs/FRONTEND.md`
- Foundations, the rules every map cites by ID (architecture, data flow, schemas, testing, accessibility, performance, documentation; versions): `docs/foundations/README.md`
- Words the docs use: `docs/foundations/glossary.md`
- How each tool in use applies them: `docs/stack/README.md`
- Versions of the runtime, tools and libraries, and the compiler options: `docs/REQUIREMENTS.md`
- Harness adoption records, and how to record one: `docs/decisions/`
- Testing (levels, where tests live and how they run; registries): `docs/TESTING.md`
- Storybook (story groups; registries): `docs/STORYBOOK.md`
- Design tokens and themes, the single source for agents: `docs/TOKENS.md`, `docs/THEMES.md`
- Quality (scale, dimensions; scoreboard, gaps, history): `docs/QUALITY_SCORE.md`
- Security (topics; registries): `docs/SECURITY.md`
- Reliability (practices; registries): `docs/RELIABILITY.md`
- Apps, packages and folders: `docs/STRUCTURE.md`
- Workspace rules: the `AGENTS.md` of `packages/ui`, `packages/native`, `packages/locales`, `packages/themes`, `packages/tokens` and `packages/skills`
