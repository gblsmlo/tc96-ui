# Templates and pages

- **Status:** Accepted by the owner on 2026-12-22 (A-7)
- **Date:** 2026-12-22
- **Origin:** owner, in the conversation of 2026-12-22. Issues #955, #701 and #845
- **Run:** [docs/runs/templates-and-pages](../../docs/runs/templates-and-pages/tasks.md)

## Story

As a developer who uses tc96, I want to see blocks working together in a real
app and get the relations between them, so that I can build the same screens in
my own app without copying a demo.

## Model

```text
Template → Page → Blocks → Patterns → Primitives → Tokens
```

- **Template** is the structure: the app frame, the routes and the navigation.
  It lives in `apps/<domain>-<template>`.
- **Page** is the content: which blocks one screen shows and with which data.
  It lives in `src/pages/page-<name>/` of its template and is named `Page<Name>`.
- A layer uses only the layers below it and may skip one.
- `AppShell` and `SingleShell` are optional patterns. The template mounts
  `AppShell`; a page mounts `SingleShell`.

In Atomic Design a page is one template filled with content. Here one template
holds several pages. The roles are the same: structure and content
(<https://atomicdesign.bradfrost.com/chapter-2/>).

## Rules

| ID | Rule | Level | Proof |
|---|---|---|---|
| AC-1 | One doc defines template and page and answers the eight questions of #955 | static | `scripts/check-templates.test.ts`, which looks for the eight headings of `docs/TEMPLATES.md` |
| AC-2 | `SingleShell` keeps the body, the sidebar and the footer in place in each combination of its props, in both themes, with no axe violation | component | `apps/storybook/src/patterns/page/single-shell/measures.stories.tsx` |
| AC-3 | A person moves between the pages of `saas-crm` by the menu and by the browser history, and the active item and the breadcrumb follow the route | component | `apps/saas-crm/src/test/navigation.test.tsx` |
| AC-4 | `PageLogin` renders with no `AppShell`; every other page renders inside one | component | `apps/saas-crm/src/test/navigation.test.tsx` |
| AC-5 | No file under `src/pages` imports `AppShell`, and no page imports another page | static | `scripts/check-templates.test.ts` |
| AC-6 | Every read and write of the app is an HTTP request answered by MSW; a request with no handler fails the test | component | `apps/saas-crm/src/test/pages.test.tsx` |
| AC-7 | Each page that reads data shows loading, error with retry, empty and data | component | `apps/saas-crm/src/test/pages.test.tsx` |
| AC-8 | Creating a task in `PageTasks` and a lead in `PageDeals` shows the new record in the list | component | `apps/saas-crm/src/test/pages.test.tsx` |
| AC-9 | Each page of `saas-crm` has no axe violation in the light and the dark theme | component | `apps/saas-crm/src/test/accessibility.test.tsx` |
| AC-10 | `templates:check` fails when a page imports a block its graph does not name, when the graph names one the page does not import, and when a route and the template graph differ | unit | `scripts/check-templates.test.ts` |
| AC-11 | `tc96 add templates/saas-crm/tasks` installs `tasks-1` and `record-dialog-tasks-1`, writes no page, route or mock, and prints the guide | unit | `packages/registry/src/cli.test.ts` |
| AC-12 | `tc96 add templates/saas-crm` installs the blocks of every page once, and `--prompt` prints the guide and writes nothing | unit | `packages/registry/src/cli.test.ts` |
| AC-13 | A consumer outside the repository installs the blocks of `templates/saas-crm/tasks` from the packed CLI and type-checks | integration | `scripts/test-consumer-registry.ts` |
| AC-14 | Storybook has no `Templates` root, and no file imports from `apps/storybook/src/templates` | static | `scripts/check-templates.test.ts` |
| AC-15 | The LawTech and FinTech screens open as apps with the behavior their stories prove today | component | `apps/lawtech-office/src/test/pages.test.tsx`, `apps/fintech-finance/src/test/pages.test.tsx` |

## The pages of the pilot

| Page | Route | Blocks | Copies |
|---|---|---|---|
| `PageLogin` | `/login` | `Login1` | the `Login1` story |
| `PageTasks` | `/tasks` | `Tasks1`, opens `RecordDialogTasks1`; alternative `Tasks2` | the `Tasks1` story |
| `PageDeals` | `/deals` | `Crm3`, opens `RecordPreview1` and `RecordDialogLeads1` | `DealsTemplate` |
| `PageContacts` | `/contacts` | `Crm1` | `Templates/Contacts` |
| `PageContact` | `/contacts/$contactId` | `SingleShell` with `RecordPropertiesContacts1` | `ContactDetailTemplate` |

Phase 6 adds `PageCompanies` (`Crm2`), `PageCalendar` (`Calendar1`) and
`PageSettings`, so every current Storybook template has a new home.

## Data

```text
page → hook → api (fetch) → MSW handler → in-memory records
```

- The handlers are split by domain in `src/mocks/handlers/` and describe the
  successful answers. A test replaces one with `worker.use(...)`
  (<https://mswjs.io/docs/best-practices/structuring-handlers>).
- The app renders after `worker.start()` resolves
  (<https://mswjs.io/docs/integrations/browser>).
- A reload brings the first records back (D-4).
- The mocks stay in the app. The CLI never installs them.

## Actions

| Page | Reads | Writes |
|---|---|---|
| `PageTasks` | list tasks | create a task, change a task |
| `PageDeals` | list deals | create a deal, change its stage |
| `PageContacts` | list contacts | none |
| `PageContact` | read a contact | change a property |

## Out of scope

- Publishing the apps at a public URL.
- `tc96 update` (#780).
- New blocks, and changes to the look of the current ones.

## Questions

| # | Question |
|---|---|
