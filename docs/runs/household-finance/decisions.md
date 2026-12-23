# Decisions: household-finance

## From the owner (2026-12-23)

- **A-1.** The app is for couples and families, mocked and complete.
- **A-2.** Auth uses the blocks of number 6.
- **A-3.** A workspace belongs to an organization. It is separate or home; the
  organization is solo or family.
- **A-4.** The owner asked for a plan by the main agent and the execution by
  subagents.
- **A-5.** Scroll is never in `AppShell` or `PageFrame`, and a page shows no title.
- **A-6.** Each app writes its own words over the texts of the blocks.
- **A-7.** The main agent works alone to the end, picks the conservative and
  recommended option, and merges to `main`. A defect found on the way is fixed
  in the pattern or in the setup, not worked around in the app.

## Shared by the tasks

- **D-1.** Every total is derived from the transactions by a pure function of
  `src/domain`. No record stores a balance, an invoice total or a budget actual,
  so two pages cannot disagree.
- **D-2.** Today is `2026-12-23`, answered by `GET /api/session` as `today`. No
  file of `src` reads the clock.
- **D-3.** The current workspace is part of the session. Every query key starts
  with the workspace id, so changing it never shows the data of another one.
- **D-4.** The API answers with the domain types. The page maps them to the
  record of the block, in a file beside the page.
- **D-5.** A card is not an account. In the records of `Finance1` and of the
  record dialogs it becomes an account of type `credit_card`.
- **D-6.** A contribution sets money aside and names the account that holds it.
  It moves no money between accounts and is not an expense.
- **D-7.** The surplus of a closed month goes to a goal, as a contribution, or
  stays in the accounts. Reopening the month removes that contribution.
- **D-8.** An installment counts in the budget in the month of its own date. The
  cents that do not divide go to the first one.
- **D-9.** `paidById` null means joint money: it stays out of the settlement.
- **D-10.** What the library lacks (invoice, budget, goals, closing) is composed
  in the page from patterns. No new block. A change in `packages/` is only the
  fix of a defect (A-7).
- **D-11.** The mock signs in by e-mail: a known address opens the session of
  that person, an unknown one answers 401. The app opens signed in as Helena.
- **D-12.** The chosen month is the search param `month` of the page, `YYYY-MM`;
  without it, the current financial month.
- **D-13.** A refused write answers `{ message }` in Portuguese with 403, 404,
  409 or 422, and the page shows that message. `HttpError` carries it.
- **D-14.** The closing and due days of a card with purchases do not change: the
  invoices are derived from them, so a new day would move old purchases to
  other invoices. Keeping the days of each period is left for a real backend.
- **D-15.** A closing stores the first and the last day it locks, so a new start
  day never moves what is locked.
