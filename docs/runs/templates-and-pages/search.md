# Search: templates-and-pages

Base: `f86fa958`.

## Shape

Monorepo cut by UI layer: `package.json` workspaces (`packages/*`, `apps/*`), `ARCHITECTURE.md` § Layers.

## Capability and feature

None fits, and none is needed: the repo has no capabilities and no BDD (`docs/decisions/0002-no-bdd-and-no-capability-layer.md`). The change lands in `packages/patterns`, `packages/registry`, `scripts`, `apps` and `packages/skills`.

## What exists

- `AppShell` is a pattern with slots (`packages/patterns/src/app-shell`, ADR 0017). Its stories already show the floating, inset and rail variants (`apps/storybook/src/patterns/app-shell/{variants,layouts}.stories.tsx`).
- `SingleShell1` is a `PageFrame` in a centered container (`apps/storybook/src/templates/single-shell/single-shell-1/single-shell-1.tsx`).
- `BLOCK-23` says the frame belongs to the page that mounts the block (`docs/foundations/blocks.md`).
- `DealsTemplate` mounts the shell, the navigation and the blocks in one file (`apps/storybook/src/templates/saas/deals/deals-template.tsx`).
- `ContactDetailTemplate` mounts no block (`apps/storybook/src/templates/contact-detail/contact-detail-template.tsx`).
- The composition graph of a template holds only `parent`, `child`, `slot`: `RecordPreview1` is a child of the shell, and nothing says `Crm3` opens it (`saas/deals/composition.graph.json`).
- `scripts/check-blocks.ts` checks the graph of blocks. No script checks the graph of a template.
- `itemCompanions` already installs `record-dialog-tasks-1` with `tasks-1` (`packages/registry/src/manifest.ts:450`).
- `PromptSource.kind` accepts `template`, but only `scripts/assembly-prompt.ts` produces one; the CLI refuses the name (`packages/registry/src/cli.ts`, `blockPrompts`).
- `Flow1` and `Flow2` stories import `withAppShell` from the templates folder (`apps/storybook/src/blocks/application/flow/flow.stories.tsx:4`).
- `apps/storybook` uses msw 3.0.7 with `setupWorker` from `msw/browser` and `onUnhandledFrame` (`.storybook/preview.ts`), TanStack Query 5.108.4, Vite 8.2.1 and Vitest browser mode.
- No router is a dependency of the repo (`docs/REQUIREMENTS.md` § Stack).
- 17 of the 538 story files are templates.

## Proof environment

- Unit: `bun test --isolate <file>`; `bun run test:registry`.
- Component: `cd apps/storybook && bunx vitest run --project=storybook --project=storybook-dark <folder>`.
- Static: `bun run typecheck`, `bun run lint:ci`, `bun run blocks:check`, `bun run public-api:check` (needs `bun run ui:build`).
- Consumer: `bun run test:consumer:registry`.
- `docs/TESTING.md` is a template with no filled row.

## Interface to follow

| Screen | Existing screen |
|---|---|
| Login | `apps/storybook/src/blocks/application/auth/`, story `Login1` |
| Tasks | `apps/storybook/src/blocks/data/tasks/tasks.stories.tsx`, `Tasks1` |
| Deals | `apps/storybook/src/templates/saas/deals/` |
| Contacts | `apps/storybook/src/templates/contacts.stories.tsx`, with `Crm1` of `apps/storybook/src/blocks/data/crm/crm.stories.tsx` |
| Contact | `apps/storybook/src/templates/contact-detail/`, in the frame of `Templates/Single Shell` |
| Companies, Calendar, Settings | the templates of the same name |
| Inbox, Matters, Entries | `apps/storybook/src/templates/{lawtech,fintech}/` |

## Not verified

- msw 3 in a production build and under a base path other than `/`: the docs page answered 404.
- The version of TanStack Router to pin: read at install.
