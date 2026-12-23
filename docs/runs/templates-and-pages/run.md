# Run: templates-and-pages

Contract: e83fadee. Plan accepted at stop 1 (A-7).

## Gate

- `plan-gate` round 1: fail (10 rows). The rows were fixed in the plan.
- Round 2: not run. The rows on `.feature` files and spec templates stay out by
  decision 0002 (D-1).

## Pull requests

| PR | Tasks | State |
|---|---|---|
| [#979](https://github.com/gblsmlo/tc96-ui/pull/979) | T-1 to T-5 | draft |
| [#980](https://github.com/gblsmlo/tc96-ui/pull/980) | T-6 to T-9 | draft |

## Tasks

| Task | Model | Check | Result |
|---|---|---|---|
| T-1 | opus | `bun run blocks:check` | ok, 168 blocks |
| T-2, T-3 | sonnet | `bun run test:scope page`; both themes | 18 passed; 28 passed |
| T-4 | opus | `bun run public-api:check --record` | two new names: `SingleShell`, `SingleShellProps` |
| T-5 | opus | `grep react-router docs/REQUIREMENTS.md` | pinned |
| T-6 | opus | `bun run --cwd apps/saas-crm test` | 8 passed |
| T-7, T-8 | sonnet, review by opus | the same | 43 passed |
| T-9 | opus | `bun run --cwd apps/saas-crm build` | built |
| T-10 | opus | `bun test --isolate scripts/check-templates.test.ts` | 14 passed, 12 broken graphs refused |
| T-11 | opus | `bun run test:registry`; `bun run test:consumer:registry` | 98 passed; the packed CLI brought `tasks-1` and `record-dialog-tasks-1` only |
| T-12 | sonnet, review by opus | `bun run skills:check` | ok |

## What the work found

- The login page ignored the dark theme, because the theme lived in the app
  shell. A screenshot showed it. It moved above the routes, with a test.
- With one workspace, `AppShellWorkspaceSwitcher` draws text outside every
  landmark. The app wraps the sidebar header in `header`. The pattern was not
  changed: its rail layout has two sidebar headers, which would be two banners.
- `RecordDialogLeads1` takes no starting stage. `PageDeals` works around it in
  `deal-dialog.ts`.
- `RecordProperties` does not edit a text that already has a value.
- `Crm3` says "lead" on a page named Negócios.

## Screens

### saas-crm

| Page | Light | Dark |
|---|---|---|
| `PageLogin` | ![](screens/saas-crm/login-light.png) | ![](screens/saas-crm/login-dark.png) |
| `PageTasks` | ![](screens/saas-crm/tasks-light.png) | ![](screens/saas-crm/tasks-dark.png) |
| `PageDeals` | ![](screens/saas-crm/deals-light.png) | ![](screens/saas-crm/deals-dark.png) |
| `PageContacts` | ![](screens/saas-crm/contacts-light.png) | ![](screens/saas-crm/contacts-dark.png) |
| `PageContact` | ![](screens/saas-crm/contact-light.png) | ![](screens/saas-crm/contact-dark.png) |
