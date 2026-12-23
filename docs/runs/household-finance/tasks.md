# Tasks: household-finance

Contract: `apps/fintech-household/src/domain/types.ts` and the tables below.
Spec: [.specs/household-finance/design.md](../../../.specs/household-finance/design.md).
Decisions: [decisions.md](decisions.md).

## Order

| # | Task | Write paths (under `apps/fintech-household/` unless said) | Waits for | Model | Done when |
|---|---|---|---|---|---|
| T1 | App skeleton, domain functions, records, session, shell, every route with a stub page | the whole app; `bun.lock`, `package.json`, `.github/workflows/templates.yml`, `docs/STRUCTURE.md`, `ARCHITECTURE.md` | contract | opus: money rules that every page depends on | domain and shell tests pass, `tsc` exit 0, `templates:check` pass |
| T2 | Auth | `src/pages/page-{login,forgot-password,reset-password,signup,welcome,invite}/**`, `src/api/auth.ts`, `src/mocks/handlers/auth.ts`, `src/test/auth.test.tsx` | T1 | sonnet | `auth` passes |
| T3 | Transactions | `src/pages/page-transactions/**`, `src/api/transactions.ts`, `src/mocks/handlers/transactions.ts`, `src/test/transactions.test.tsx` | T1 | sonnet | `transactions` passes |
| T4 | Accounts and statement | `src/pages/page-{accounts,account}/**`, `src/api/accounts.ts`, `src/mocks/handlers/accounts.ts`, `src/test/accounts.test.tsx` | T1 | sonnet | `accounts` passes |
| T5 | Cards and invoices | `src/pages/page-{cards,card}/**`, `src/api/cards.ts`, `src/mocks/handlers/cards.ts`, `src/test/cards.test.tsx` | T1 | sonnet | `cards` passes |
| T6 | Budget and goals | `src/pages/page-{budget,goals}/**`, `src/api/{budget,goals}.ts`, `src/mocks/handlers/{budget,goals}.ts`, `src/test/{budget,goals}.test.tsx` | T1 | sonnet | `budget` and `goals` pass |
| T7 | Overview and closing | `src/pages/page-{overview,closing}/**`, `src/api/{overview,closing}.ts`, `src/mocks/handlers/{overview,closing}.ts`, `src/test/{overview,closing}.test.tsx` | T1 | sonnet | `overview` and `closing` pass |
| T8 | Settings and notifications | `src/pages/page-{profile,workspaces,members,categories,tags,notification-settings,notifications}/**`, `src/api/{settings,notifications}.ts`, `src/mocks/handlers/{settings,notifications}.ts`, `src/test/{settings,notifications}.test.tsx` | T1 | sonnet | `settings` and `notifications` pass |
| T9 | Whole app: accessibility, scroll, graphs, screenshots, docs | `src/test/{accessibility,page-scroll}.test.tsx`, `template.graph.json`, `scripts/template-screens.ts`, `docs/runs/household-finance/**` | T2 to T8 | main agent | every check of the PR |

T1 writes every route file, `routeTree.gen.ts`, `src/mocks/handlers/index.ts`
and an empty handler file per slice, so T2 to T8 never write the same file. A
slice that needs a change outside its paths reports it instead of making it.

## Domain functions (T1)

All pure, in `src/domain/`. `Records` is the store of the mocks.

| File | Exports |
|---|---|
| `days.ts` | `addDays`, `addMonths(month, n)`, `sameDayNextMonth(day, n)`, `isWeekend` |
| `months.ts` | `financialMonthOf(day, startDay)`, `financialMonth(month, startDay)`, `startDayOf(workspace, person)`, `inMonth(day, financialMonth)` |
| `entries.ts` | `transactionsOf(entry, { entryId, idOf, workspaceId })` |
| `invoices.ts` | `invoiceMonthOf(day, card)`, `invoicesOf(card, transactions, today)`, `currentInvoiceOf(invoices)`, `availableLimitOf(card, invoices)` |
| `balances.ts` | `accountBalances({ accounts, cards, financialMonth, today, transactions })`, `statementOf(account, transactions)` |
| `budget.ts` | `budgetProgress({ categories, financialMonth, lines, transactions })`, `budgetAlert(before, after)` |
| `goals.ts` | `goalProgress(goal, today)` |
| `closing.ts` | `closingIssues(...)`, `monthSummary(transactions, financialMonth)` |
| `settlement.ts` | `settlementOf(split, transactions, financialMonth)` |
| `access.ts` | `visibleWorkspaces(session data)`, `canWrite(role)`, `canManage(role)`, `inviteStatus(invite, today)` |
| `format.ts` | `formatCents`, `formatDay`, `formatMonth` (pt-BR, BRL) |

## API

`w` is `/api/workspaces/:workspaceId`. Reads of another person's workspace
answer 404; writes of a viewer, 403; writes in a closed month, 409.

| Slice | Requests |
|---|---|
| session (T1) | `GET /api/session` (401 without one), `POST /api/session`, `PATCH /api/session { workspaceId }`, `DELETE /api/session` |
| auth | `POST /api/password/forgot`, `POST /api/password/reset`, `POST /api/signup`, `POST /api/organizations { kind, name }`, `GET /api/invites/:id`, `POST /api/invites/:id/accept` |
| transactions | `GET w/transactions` (page, filters, sort, search, `month`), `GET w/transactions/catalogs`, `POST w/entries`, `POST w/transfers`, `PATCH w/transactions/:id`, `DELETE w/transactions/:id` |
| accounts | `GET w/accounts` (with balances), `POST w/accounts`, `PATCH w/accounts/:id`, `GET w/accounts/:id/statement` |
| cards | `GET w/cards` (with the current invoice and the limit), `POST w/cards`, `PATCH w/cards/:id`, `GET w/cards/:id` (all invoices), `POST w/cards/:id/invoices/:month/payments` |
| budget | `GET w/budget?month`, `PUT w/budget/:month/:categoryId { plannedCents }`, `DELETE w/budget/:month/:categoryId`, `POST w/budget/:month/copy` |
| goals | `GET w/goals`, `POST w/goals`, `PATCH w/goals/:id`, `DELETE w/goals/:id`, `POST w/goals/:id/contributions`, `DELETE w/goals/:id/contributions/:contributionId` |
| overview | `GET w/overview?month` |
| closing | `GET w/closings` (closed months), `GET w/closings/:month` (issues, summary, settlement, closing), `POST w/closings/:month { destination }`, `DELETE w/closings/:month` |
| settings | `PATCH /api/me`, `PATCH /api/organization`, `POST /api/workspaces`, `PATCH w`, `GET /api/members` (with invites), `PATCH/DELETE /api/members/:personId`, `POST /api/invites`, `POST /api/invites/:id/resend`, `DELETE /api/invites/:id`, `GET/POST w/categories`, `PATCH w/categories/:id`, `GET/POST w/tags`, `PATCH/DELETE w/tags/:id`, `GET/PUT /api/me/notification-preferences` |
| notifications | `GET /api/notifications`, `PATCH /api/notifications/:id { read }`, `POST /api/notifications/read-all` |

## Records (T1)

Today is 2026-12-23. The family is Souza Lima:

- Helena Souza, owner, signed in. Her month starts on day 5.
- Caio Lima, member. Lúcia Souza, viewer. One pending invite, one expired.
- Workspaces: Casa (home, starts on day 1, split by income: Helena R$ 6.000,00,
  Caio R$ 3.000,00), Helena (separate), Caio (separate, never seen by Helena).
- Casa: joint checking account, savings, wallet; two cards, one with a closed
  invoice waiting for payment and one paid, both with an open one; installments
  that cross months; rent, market, school, energy, internet, health, leisure.
- Months from September to December. September and October are closed. November
  has ended and one expense has no category, so it cannot close yet.
- December: one budget line over, one between 80% and 100%, bills still to pay.
- Goals: a trip, an emergency fund, one reached.
- Notifications of each event, some unread.
