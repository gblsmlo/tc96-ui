# Tasks: templates-and-pages

Contract: e83fadee

## Tree

```text
.specs/adr/0020-templates-hold-pages.md (new)
.specs/adr/0004-templates-only-in-storybook.md
.specs/templates-and-pages/design.md (new)
.github/workflows/templates.yml (new)
AGENTS.md
ARCHITECTURE.md
.specs/adr/0019-blocks-foundation.md
bun.lock
bunfig.toml
package.json
docs/TEMPLATES.md (new)
docs/BLOCKS.md
docs/REQUIREMENTS.md
docs/STRUCTURE.md
docs/cli.md
docs/consumers.md
docs/index.md
docs/decisions/README.md
docs/decisions/0004-tanstack-router-in-template-apps.md (new)
docs/foundations/blocks.md
docs/foundations/README.md
docs/architecture/layer-decision-map.md
docs/architecture/public-api-exports.json
docs/architecture/ui-package-exports.json
docs/runs/templates-and-pages/** (new)
packages/patterns/src/page/AGENTS.md
packages/patterns/src/page/test/** (new)
packages/blocks/src/AGENTS.md
packages/patterns/src/page/composition.graph.json
packages/patterns/src/page/composition/index.ts
packages/patterns/src/page/composition/single-shell/** (new)
packages/patterns/src/app-shell/AGENTS.md
packages/registry/src/template-graph.ts (new)
packages/registry/src/template-graph.test.ts (new)
packages/registry/src/manifest.ts
packages/registry/src/build-registry.ts
packages/registry/src/cli.ts
packages/registry/src/cli.test.ts
packages/skills/skills/template-assembly/**
scripts/check-templates.ts (new)
scripts/check-templates.test.ts (new)
scripts/template-screens.ts (new)
scripts/assembly-prompt.ts
scripts/assembly-prompt.test.ts
scripts/test-consumer-registry.ts
apps/saas-crm/** (new)
apps/lawtech-office/** (new)
apps/fintech-finance/** (new)
apps/storybook/.storybook/main.ts
apps/storybook/src/patterns/page/single-shell.stories.tsx (new)
apps/storybook/src/blocks/application/flow/flow.stories.tsx
apps/storybook/src/blocks/doc.mdx
apps/storybook/src/introduction.mdx
apps/storybook/src/templates/** (removed)
```

Inside a template app:

```text
apps/saas-crm/
  template.graph.json
  public/mockServiceWorker.js        written by `msw init`
  src/
    main.tsx                         starts the worker, then renders
    router.tsx
    routes/                          login.tsx, _app.tsx (AppShell), _app/<page>.tsx
    pages/page-<name>/               page-<name>.tsx, use-<name>.ts, page.graph.json
    api/                             fetch and query options, one file per domain
    mocks/                           browser.ts, handlers/<domain>.ts, records/<domain>.ts
    test/
```

## Tasks

| ID | Task | Serves | Write paths | Waits for | Done when |
|---|---|---|---|---|---|
| T-1 | Write the definition of template and page, ADR 0020 and the map changes, and move `BLOCK-23` to the template | design:AC-1 | `docs/TEMPLATES.md` (new), `.specs/adr/0020-templates-hold-pages.md` (new), `.specs/adr/0004-templates-only-in-storybook.md`, `docs/foundations/blocks.md`, `docs/architecture/layer-decision-map.md`, `docs/index.md`, `docs/BLOCKS.md`, `packages/blocks/src/AGENTS.md` | — | `grep -c '^### ' docs/TEMPLATES.md` shows 8, one heading per question of #955 |
| T-2 | Implement `SingleShell` over `PageFrame`, with its graph and guide | design:AC-2 | `packages/patterns/src/page/composition/single-shell/single-shell.tsx`, `packages/patterns/src/page/composition.graph.json`, `packages/patterns/src/page/AGENTS.md`, `packages/patterns/src/page/test/single-shell.test.tsx` (new) | — | `bun run test:scope page` shows the unit and story tests passing |
| T-3 | Write the `SingleShell` stories from those of `SingleShell1`, `Layout4` and `Layout5` | design:AC-2 | `apps/storybook/src/patterns/page/single-shell.stories.tsx` (new) | T-2 | `bun run --cwd apps/storybook test --project=storybook --project=storybook-dark src/patterns/page/` shows every story passing |
| T-4 | Record the new export in the public API baselines | design:AC-2 | `docs/architecture/public-api-exports.json`, `docs/architecture/ui-package-exports.json` | T-2 | `bun run public-api:check` shows no missing export |
| T-5 | Record the TanStack Router decision and the versions of the apps | design:AC-3 | `docs/decisions/0004-tanstack-router-in-template-apps.md` (new), `docs/REQUIREMENTS.md`, `AGENTS.md` | — | `grep -n 'react-router' docs/REQUIREMENTS.md` shows the pinned version |
| T-6 | Create `apps/saas-crm` by D-2 to D-5: manifest, Vite, router, layout route with `AppShell`, MSW worker, test setup, root scripts, and `PageTasks` as the reference page | design:AC-3, design:AC-4, design:AC-6, design:AC-7, design:AC-8 | `apps/saas-crm/package.json` (new), `apps/saas-crm/src/**` (new), `apps/saas-crm/public/mockServiceWorker.js` (new), `apps/saas-crm/*.ts` (new), `apps/saas-crm/index.html` (new), `package.json`, `bun.lock`, `bunfig.toml` | T-1, T-5 | `bun run --cwd apps/saas-crm test` shows the navigation and the task tests passing |
| T-7 | Add `PageLogin`, `PageDeals`, `PageContacts` and `PageContact`, each with its handlers and states, copying `PageTasks` | design:AC-3, design:AC-4, design:AC-6, design:AC-7, design:AC-8 | `apps/saas-crm/src/**` | T-2, T-6 | `bun run --cwd apps/saas-crm test src/test/pages.test.tsx` shows four states per page with data |
| T-8 | Test the accessibility of each page in both themes | design:AC-9 | `apps/saas-crm/src/test/accessibility.test.tsx` (new) | T-7 | `bun run --cwd apps/saas-crm test src/test/accessibility.test.tsx` shows five pages in two themes |
| T-9 | Run the typecheck, build and tests of the apps in CI, and describe `apps/saas-crm` | design:AC-3, design:AC-9 | `.github/workflows/templates.yml` (new), `docs/STRUCTURE.md`, `ARCHITECTURE.md` | T-8 | `bun run --cwd apps/saas-crm build` shows a finished build |
| T-10 | Write the two graph levels of `saas-crm` and `templates:check` by D-6 | design:AC-5, design:AC-10 | `scripts/check-templates.ts` (new), `scripts/check-templates.test.ts` (new), `apps/saas-crm/template.graph.json` (new), `apps/saas-crm/src/pages/*/page.graph.json` (new), `package.json` | T-7 | `bun test --isolate scripts/check-templates.test.ts` shows each broken graph refused |
| T-11 | Build the template items and make the CLI install their blocks and print the guide | design:AC-11, design:AC-12, design:AC-13 | `packages/registry/src/template-graph.ts`, `packages/registry/src/template-graph.test.ts` (new), `packages/registry/src/manifest.ts`, `packages/registry/src/build-registry.ts`, `packages/registry/src/cli.ts`, `packages/registry/src/cli.test.ts`, `scripts/test-consumer-registry.ts` | T-10 | `bun run test:registry` shows the template cases passing |
| T-12 | Update the skill `template-assembly` and the CLI guides to the new command and to the page layer | design:AC-11, design:AC-12 | `packages/skills/skills/template-assembly/**`, `docs/cli.md`, `docs/consumers.md` | T-11 | `bun run skills:check` shows ok |
| T-13 | Add `PageCompanies`, `PageCalendar` and `PageSettings` to `saas-crm`, with graphs and tests | design:AC-14 | `apps/saas-crm/src/**`, `apps/saas-crm/template.graph.json` | T-8, T-10 | `bun run --cwd apps/saas-crm test` shows eight pages |
| T-14 | Create `apps/lawtech-office` (Inbox, Matters) and `apps/fintech-finance` (Entries) from the shape of `saas-crm` | design:AC-15 | `apps/lawtech-office/**` (new), `apps/fintech-finance/**` (new), `package.json`, `bun.lock`, `.github/workflows/templates.yml`, `docs/STRUCTURE.md` | T-9, T-10 | `bun run templates:test` shows the tests of the three apps passing |
| T-15 | Take the shell out of the `Flow1` and `Flow2` stories | design:AC-14 | `apps/storybook/src/blocks/application/flow/flow.stories.tsx` | — | `bun run --cwd apps/storybook test --project=storybook src/blocks/application/flow/` shows both passing |
| T-16 | Remove the `Templates` root, its code and what reads it, and check that it stays out | design:AC-14 | `apps/storybook/src/templates/**`, `apps/storybook/.storybook/main.ts`, `apps/storybook/src/introduction.mdx`, `apps/storybook/src/blocks/doc.mdx`, `scripts/assembly-prompt.ts`, `scripts/assembly-prompt.test.ts`, `scripts/check-templates.ts`, `scripts/check-templates.test.ts`, `packages/patterns/src/app-shell/AGENTS.md`, `packages/patterns/src/page/AGENTS.md`, `packages/blocks/src/AGENTS.md` | T-1, T-3, T-11, T-13, T-14, T-15 | `bun run storybook:typecheck` shows no error |
| T-17 | Take a screenshot of each page, in the light and the dark theme, and show them in `run.md` (A-7) | design:AC-9 | `docs/runs/templates-and-pages/run.md` (new), `docs/runs/templates-and-pages/screens/**` (new), `scripts/template-screens.ts` (new) | T-8, T-13, T-14 | `ls docs/runs/templates-and-pages/screens` shows two files per page |

## Models

- **T-1:** opus. Defines the words every later task uses.
- **T-2, T-3, T-4, T-5:** sonnet. The code exists; it is moved, renamed and recorded.
- **T-6:** opus. First app: router, worker, layout and the page the others copy.
- **T-7:** sonnet. Four pages from a finished example.
- **T-8, T-9:** sonnet. Tests and CI from written rules.
- **T-10, T-11:** opus. Cross packages and change what the CLI does.
- **T-12, T-13, T-14, T-15:** sonnet. Repeat a proven shape.
- **T-16, T-17:** sonnet. Removal guarded by the checks.

A tooling change of a task (`bunfig.toml`, CI) goes in its own commit.
The main session reviews each diff and runs its command before the commit.
A sonnet task that fails twice with the right context goes to opus.
