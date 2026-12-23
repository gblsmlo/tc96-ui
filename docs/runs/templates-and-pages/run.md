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
| [#981](https://github.com/gblsmlo/tc96-ui/pull/981) | T-10 to T-12 | draft |
| [#982](https://github.com/gblsmlo/tc96-ui/pull/982) | T-13 to T-17 | draft |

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
| T-13 | sonnet, review by opus | `bun run --cwd apps/saas-crm test` | 67 passed |
| T-14 | sonnet, review by opus | `bun run test` in each app | 22 passed (lawtech-office); 13 passed (fintech-finance) |
| T-15 | opus | flow stories, both themes | 12 passed |
| T-16 | sonnet, removal by opus | `bun run ci:static`; `bun run test:registry`; `bun run build`; kanban, kanban-card and collection stories | ok; 98 passed; 168 blocks and 3 templates; 356 passed |
| T-17 | opus | `bun run templates:screens` | 11 pages, light and dark |

The full gate was not run here. CI runs its parts.

## What the work found

- The login page ignored the dark theme, because the theme lived in the app
  shell. A screenshot showed it. It moved above the routes, with a test.
- With one workspace, `AppShellWorkspaceSwitcher` draws text outside every
  landmark. The app wraps the sidebar header in `header`. The pattern was not
  changed: its rail layout has two sidebar headers, which would be two banners.
- `RecordDialogLeads1` took no starting stage, and `PageDeals` worked around it.
  It now takes `defaultValues`.
- `RecordProperties` does not edit a text that already has a value.
- `Crm3` said "lead" on a page named Negócios, `Crm1` "pessoa" on Contatos and
  `Inbox1` "Inbox" on Caixa de entrada. Each app now has its own words in
  `src/vocabulary.ts` (owner, 2026-12-22).
- The kanban move test of `lawtech-office` failed in two of eight runs: it
  dropped the card before the board had taken the new column. It now waits for
  the column, and ten runs passed.
- When the board refuses a move by keyboard, the focus goes to the `body`. The
  library was not changed.
- A grouped list with no records shows no empty message
  (`packages/patterns/src/list-view/components/list-view.tsx`).
- `Stats8` shows a rise of the outflow in green, and asks for a `summary` also
  while it loads or fails.
- The read column of `Inbox1` shows cut dots beside the mark.
- The close button of `RecordDialogFinance1` is named "Close", in English.
- `Crm2` and `Calendar1` report `open` even when the page has no destination.
- `PageCompanies` has no open pipeline, contacts or "Nova empresa", which the
  old Storybook screen had. The stories of `Layout1` to `Layout5` are gone.
- `calendar-view-harness.tsx` and `calendar-workspace.tsx`, in the collection
  fixtures of Storybook, had no reader before this delivery. They were removed, which
  leaves `calendar-toolbar.tsx` and `events.ts` with no reader.

## Screens

### saas-crm

| Page | Light | Dark |
|---|---|---|
| `PageLogin` | ![](screens/saas-crm/login-light.png) | ![](screens/saas-crm/login-dark.png) |
| `PageTasks` | ![](screens/saas-crm/tasks-light.png) | ![](screens/saas-crm/tasks-dark.png) |
| `PageDeals` | ![](screens/saas-crm/deals-light.png) | ![](screens/saas-crm/deals-dark.png) |
| `PageContacts` | ![](screens/saas-crm/contacts-light.png) | ![](screens/saas-crm/contacts-dark.png) |
| `PageContact` | ![](screens/saas-crm/contact-light.png) | ![](screens/saas-crm/contact-dark.png) |
| `PageCompanies` | ![](screens/saas-crm/companies-light.png) | ![](screens/saas-crm/companies-dark.png) |
| `PageCalendar` | ![](screens/saas-crm/calendar-light.png) | ![](screens/saas-crm/calendar-dark.png) |
| `PageSettings` | ![](screens/saas-crm/settings-light.png) | ![](screens/saas-crm/settings-dark.png) |

### lawtech-office

| Page | Light | Dark |
|---|---|---|
| `PageInbox` | ![](screens/lawtech-office/inbox-light.png) | ![](screens/lawtech-office/inbox-dark.png) |
| `PageMatters` | ![](screens/lawtech-office/matters-light.png) | ![](screens/lawtech-office/matters-dark.png) |

### fintech-finance

| Page | Light | Dark |
|---|---|---|
| `PageEntries` | ![](screens/fintech-finance/entries-light.png) | ![](screens/fintech-finance/entries-dark.png) |
