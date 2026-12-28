---
title: Finance pages
kind: spec
description: "Which blocks build each page of a personal and household finance app (settings, accounts, transactions, credit card, planning, reports, investments, wishlist, home and private workspaces): the coverage of the catalog, the new blocks and the existing ones to revisit. Read before adding or changing a finance block."
origin: tc96-ui
applies-to: packages/blocks, packages/registry, apps/storybook/src/blocks
rules: [BLOCK]
---

# Finance pages

- **Status:** Requested by the owner on 2026-12-28; the eleven blocks of § 3 are written, § 5 and § 8 wait for the owner
- **Related:** [household-finance](../household-finance/design.md), whose vocabulary and rules (`AC-*`) this spec reuses

## Contents

1. Story
2. Coverage of the catalog
3. New blocks
4. Contract of the new blocks
5. Existing blocks to revisit
6. Execution
7. Decisions
8. Open questions

## 1. Story

As a person who builds a finance app for one person or for a family, I want a
block for each page of the app, so that I install the page and change only its
words and its data.

The pages the owner listed: Settings (My Account, Subscriptions, Team, Privacy,
Preferences), Accounts, Transactions, Credit Card, Planning, Reports,
Investments, Wishlist, and the Home and Private workspaces.

## 2. Coverage of the catalog

"Covered" means a block of the catalog already answers the page. "New" is a block
of § 3. A dialog or a widget listed beside a page is a companion, not the page.

| Page | Covered by | Gap | New |
|---|---|---|---|
| Settings · My Account | `settings-account-1` (profile), `settings-account-4` (e-mail, sessions, delete) | a change of password and the second factor exist only in the Auth blocks; see § 8 | none |
| Settings · Subscriptions | `settings-account-2` (plan, usage, `onChangePlan`), `settings-account-3` (invoices) | no block shows the payment method, the plans to choose from or a cancel; see § 8 | none |
| Settings · Team | `settings-workspace-2` (members, invitations, seats; `roles` takes member and viewer), `team-invite-1` | none; `settings-role-permission-1` edits roles, so it does not show the fixed rules of owner, member and viewer | none |
| Settings · Privacy | `settings-security-1` | none | none |
| Settings · Preferences | `settings-preference-2` (language), `-3` (theme); `-1` repeats the font size of `-2` and the theme of `-3`, so it stays out of the page | the preferences of money: currency, the day the month starts, how an amount is written | `settings-preference-4` |
| Accounts | `finance-3` (the statement of one), `record-dialog-finance-6` (adjust the balance), `-7` (transfer); `settings-catalog-8` knows only bank and cash | the balances: each account, the subtotal of a type and the total | `finance-7` |
| Transactions | `finance-1`, `record-dialog-finance-1`, `-7`, `-8`, `record-single-finance-1`, `finance-widget-6`, `-16` | none; see § 5 | none |
| Credit Card | `finance-6` (installments) | the cards with limit and invoice; the purchases of one invoice | `finance-8`, `finance-9` |
| Planning | `finance-widget-1`, `-11`, `-12`, `-13`, `record-dialog-goals-1`, `-2` | the budget of a month by category; the goals as a collection | `finance-10`, `finance-11` |
| Reports | `finance-dashboard-1` (a business: receivables, client money), `finance-widget-2`, `-12` | the report of a person or a house: income, expenses, savings, categories against the period before | `finance-dashboard-2` |
| Investments | `finance-widget-4`, `-5`, `-7`, `-9`, `-10` | the holdings of a portfolio | `finance-12` |
| Wishlist | none | the wishes and the decision to buy one | `finance-13`, `finance-widget-17` |
| Home and Private | `finance-widget-14`, `-15`, `record-dialog-finance-9`; `settings-workspace-1` always draws a URL and a time zone | the workspaces of an organization: the home a family shares and the private one of each person | `settings-workspace-3` |

The switch between workspaces in the sidebar is part of the app shell, so it is
not a block (`BLOCK-23`).

## 3. New blocks

Every block has the domain `finance`. A number is the next of its group
(`BLOCK-08`); `finance-widget-8` left the catalog and its number stays free.

| Block | Category | Title | Shows |
|---|---|---|---|
| `finance-7` | Data | Account Balances | The accounts grouped by type (checking, savings, wallet, investment), each with the balance now and the one expected at the end of the month, a subtotal per type and the total |
| `finance-8` | Data | Credit Cards | The credit cards, each with the limit in use and the one left, the open invoice and its closing and due days |
| `finance-9` | Data | Card Invoice | The purchases of one invoice of a card, under the invoices of the card by month with the total and the state of each, and the payment of the chosen one |
| `finance-10` | Data | Monthly Budget | The categories of a month with what was planned, spent and left, the planned amount edited in place and saved together |
| `finance-11` | Data | Savings Goals | The goals with what is saved, what is left, the date and the amount a month that reaches it on time |
| `finance-12` | Data | Investment Holdings | The assets of a portfolio grouped by class, with quantity, average price, value now, return and share of the total |
| `finance-13` | Data | Purchase Wishlist | The things a person or a house wants to buy by stage of the decision, with the price, who wants it, the votes and when the free money pays for it |
| `finance-widget-17` | Widgets | Purchase Decision Widget | One wish: its price against the free money, the months of saving that pay for it, what it delays in the goals, the votes of the house and the buttons that decide |
| `finance-dashboard-2` | Dashboards | Personal Finance Report Dashboard | Income, expenses and what was saved in a period, the months side by side, the expenses by category against the period before and the largest expenses |
| `settings-preference-4` | Settings | Money Preference Settings | The currency, the day the month starts, the first day of the week and how an amount and a date are written, each with a sample |
| `settings-workspace-3` | Settings | Home And Private Workspace Settings | The workspaces of an organization: the home a family shares and the private one of each person, with who takes part, the day the month starts and how the home splits its expenses |

### Records and gestures

| Block | Record and fields | Gestures (`onAction` or a callback) |
|---|---|---|
| `finance-7` | account: name, type, institution, balance, expected balance, last movement, archived | create, open the statement, edit, adjust the balance, transfer, archive |
| `finance-8` | card: name, brand, last four digits, limit, used, open invoice total, closing day, due day, state of the invoice, holder | create, open the invoice, pay the invoice, edit, archive |
| `finance-9` | purchase: day, title, category, installment `x/y`, amount, who bought, shared or private; invoice of the strip: month, total, state (future, open, closed, partial, paid, overdue), due day | choose the invoice, pay it, change a category, mark as shared, dispute a purchase, export |
| `finance-10` | budget line: category, parent category, planned, spent, left, share used (warns from 80%, over above 100%) | edit the planned amount, save, discard, copy the month before, open the expenses of a category |
| `finance-11` | goal: name, target, saved, left, date, amount a month, state (on time, late, reached, paused), owner | create, contribute, edit, pause, archive |
| `finance-12` | holding: asset, ticker, class, quantity, average price, price now, value, return in amount and percent, share | add a trade (buy or sell), record income, open the asset, export |
| `finance-13` | wish: name, price, stage (wanted, thinking, decided, bought, dropped), priority, who wants it, votes for and against, the date it can be bought, link, the days it waits | create, vote, move to a stage, mark as bought, turn into a goal, drop |
| `finance-widget-17` | one wish and the numbers of its decision | buy, wait, drop, turn into a goal, vote |
| `finance-dashboard-2` | totals of a period, months, categories, largest expenses | change the period, open a category, open an expense, export |
| `settings-preference-4` | the values of each preference | one callback per preference |
| `settings-workspace-3` | workspace: name, kind (home, private), members, the day the month starts, split rule of the home, default | create, rename, change members, set the default, change the start day, open the house agreement, archive |

### As delivered

Where a block left the two tables above, and why.

| Block | What changed | Why |
|---|---|---|
| `finance-7` | The types are bank, cash, credit card and other, not checking, savings, wallet and investment. The total and the subtotals arrive in `totals`. `unarchive` joins the gestures | The vocabulary has only those account types; the block gets one page, so it cannot sum |
| `finance-8` | Pay, edit and archive are in the row menu. `closesOn` and `dueOn` are days of the invoice to act on, not days of the month | A gallery card reports only open, edit and events; a day of the month would need the clock |
| `finance-9` | Choosing and paying an invoice are the events `invoice` and `pay` of `onAction`. Shared or private is a select in the row. "Upcoming" and "Partly paid" are texts of the block | Every gesture of a finance block is one `onAction`; the vocabulary has no future and no partial state |
| `finance-10` | The parent category is a text under the name, in one flat list. The save bar is a copy of the one of `inventory-1` | Sorting and paging stay on one list; a block cannot import another |
| `finance-11` | The house is an entry of the `owners` catalog. On time, late and reached are texts of the block | The owner filter lists it like a person; of the states of a goal the vocabulary has only paused |
| `finance-12` | Value, return and share of a holding and the subtotal of a class arrive ready. Buy and sell are options of `create` | The block gets one page |
| `finance-13` | A board and a table, no list. `waitingDays` and `waitedEnough` arrive ready. Home or private is a filter | No clock in the block |
| `finance-widget-17` | The amounts are in major units, like the other finance widgets, not in cents | The group |
| `finance-dashboard-2` | The categories against the period before are a ranking chart beside a table. A category and an expense open from their name. A change is a ratio, also for the share saved | `CategoryBarChart` draws one bar per category, a chart has no select callback, and `TrendIndicator` writes no other unit |
| `settings-preference-4` | Two sections, Money and Calendar. The week starts on Sunday or Monday only | `startOfWeek` of core takes those two |
| `settings-workspace-3` | Create makes a private workspace only. Every workspace has the select of the day the month starts | A family has one home (AC-1); see § 8 for AC-16 |

### Companions

A companion is installed with its block (`itemCompanions` in
`packages/registry/src/manifest.ts`) and is never imported (`BLOCK-03`). The
new blocks declare only the block one of their gestures opens.

| Block | Installed with it | The gesture that opens it |
|---|---|---|
| `finance-7` | `record-dialog-finance-7` | transfer between two accounts |
| `finance-8` | `finance-9` | open the invoice of a card |
| `finance-11` | `record-dialog-goals-1`, `record-dialog-goals-2` | create a goal; contribute |
| `finance-13` | `finance-widget-17` | decide one wish |
| `settings-workspace-3` | `record-dialog-finance-9` | open the house agreement |

## 4. Contract of the new blocks

- The data blocks follow the finance blocks (`packages/blocks/src/AGENTS.md`,
  Invariants): built on `Collection`, they never filter, sort or page what they
  receive, the state is `state` and `onStateChange`, every gesture is one
  `onAction`, and workspace data arrives in `catalogs`. Money is integer cents,
  a day is `YYYY-MM-DD`, a month is `YYYY-MM`. They page with 10, 20 and 50,
  starting at 20.
- A list, a gallery, a table or a board of the same records is a layout of one
  block, not a number (`BLOCK-10`).
- The widget follows `Widget` (`pending`, `error`, `onRetry`, `labels`); the
  dashboard follows `FinanceDashboard1` (one `pending`, `error` and `onRetry` for
  the page); the settings blocks hold no value and set no maximum width.
- Texts default to English and each one is replaced by a prop, the definition or
  the schema (`BLOCK-14`). The stories write them in pt-BR from a `fixtures`
  file.
- One visible story per block, with no `play` and no story of a state
  (`BLOCK-20`).

## 5. Existing blocks to revisit

Two audits read 50 blocks on 2026-12-28 with the `block-catalog` skill: the
finance data blocks, dialogs, record pages and dashboard, and the finance
widgets and the settings blocks the pages of § 2 use. The main agent opened
again the line of each item below. Nothing here changed in the first delivery:
a removed prop or a changed behavior is a breaking change that waits for the
owner (`block-catalog` skill, § 3).

### What stops a finance page today

| # | Block | Page | What is wrong | Rule | Change | Breaking |
|---|---|---|---|---|---|---|
| R-1 | `record-single-finance-1` | Transactions | The groups Client and Case or lawsuit always render, with an add button, and no prop leaves them out (`record-single-finance-1.tsx:131`) | `BLOCK-16` | a prop that leaves groups out | no |
| R-2 | `record-dialog-finance-1` | Transactions | The required prop `category` (`'lawtech' \| 'saas'`) picks the schema, and the income schema requires a client (`types.ts:22`) | `BLOCK-11` | split by use case, or make `category` optional with a schema that has no client | optional: no; split: yes |
| R-3 | `finance-1` | Transactions | The record requires `caseId`, `clientId` and `feeType` and has no kind for an invoice payment (`data/finance/shared/types.ts:60`); installing it also brings the law-firm dialogs `record-dialog-finance-2` and `-3` (`manifest.ts:95`) | `BLOCK-10` | a new number for the transaction of a person (who paid, tags, card, expected or settled), or optional law fields | new number: no |
| R-4 | `settings-workspace-1` | Home and Private | The block stores the time zone (`settings-workspace-1.tsx:92`); the delete button renders without its callback (`:193`); the URL and time zone rows are always drawn | `BLOCK-12` | controlled time zone, button only with its callback, optional rows | the controlled value: yes |
| R-5 | `settings-catalog-8` | Accounts | The types are `'bank' \| 'cash'` (`types.ts:3`) with labels and icons written by hand, while the vocabulary has the account types | vocabulary guardrail | types, labels and icons from the vocabulary | no |
| R-6 | `finance-widget-16` | Transactions, Home | The block stores the answered expenses (`finance-widget-16.tsx:31`), so an answer the app fails to save never returns | `BLOCK-12` | the answered state belongs to the app | yes |
| R-7 | every finance block | Settings · Preferences | Three sources for the currency: the collections default to `BRL` by prop, the dialog schemas fix `'BRL'` (`finance-entries-schema-ui.ts:17`) and the record pages fix `'USD'` (`record-single-finance-1/schema-ui.ts:149`). The widgets take amounts in major units; the data blocks take integer cents | `BLOCK-14` | one prop for the currency in each block | no |

### Smaller findings

| Block | What | Rule |
|---|---|---|
| `finance-6` | The steppers of the number of installments have no name a text replaces (`finance-6-months.tsx:124`); the cap of 48 is fixed | `BLOCK-14` |
| `finance-widget-9`, `-10` | No default `empty` text, so with no data the chart is drawn empty | `BLOCK-13` |
| `finance-widget-14` | The block computes who pays whom (`settle-up.ts`); the household spec derives it in the app (AC-15) | `BLOCK-12`, a doubt |
| `record-dialog-finance-8`, `-9` | Border and color classes on `ToggleGroupItem` (`records/shared/record-dialog/choice-group.tsx:40`) | `BLOCK-15` |
| `settings-account-1`, `settings-workspace-1` | The same `AvatarUploadTrigger` copied in two groups | `BLOCK-19` |
| `settings-catalog-9` | Palette colors read in a component (`bg-red-700`) | `docs/TOKENS.md` |
| `settings-preference-2` | The title says "Interface and theme" and the block has no theme | `BLOCK-26` |
| `finance-dashboard-1` | The title "Finance Dashboard" no longer tells it apart from `finance-dashboard-2` | `BLOCK-26` |
| `record-dialog-finance-2`, `-3`, `-4` | Law-firm dialogs with the domain `finance`, though `legal` is a domain | `BLOCK-25`, a doubt |

### Blocks that serve a business, not these pages

`finance-2` (receivables), `finance-4` (payments of a provider), `finance-5`
(client money), `record-dialog-finance-2` to `-5`, `record-single-finance-2` and
`-3`, `settings-catalog-10` (cost centers) and `finance-widget-3` stay as they
are. `finance-widget-4`, `-5`, `-7` and `-10` are market cards: they serve the
Investments page by props, beside `finance-12`.

## 6. Execution

The main agent writes this spec, the catalog entries, the companions, the docs
and the changeset. Subagents write the blocks, each in its own folders:

| Agent | Blocks | Closest model |
|---|---|---|
| A | `finance-7`, `finance-12` | `revenue-2` (groups with a subtotal), `finance-5` |
| B | `finance-8`, `finance-9` | `finance-6` (a strip above the table), `documents-2` (gallery) |
| C | `finance-10`, `finance-11` | `inventory-1` (edited in place, saved together), `finance-6` |
| D | `finance-13`, `finance-widget-17` | `tasks-2` (list and board), `finance-widget-13`, `-14` |
| E | `finance-dashboard-2` | `finance-dashboard-1` |
| F | `settings-preference-4`, `settings-workspace-3` | `settings-preference-2`, `settings-workspace-2`, `settings-catalog-8` |
| G | audit of the existing blocks, read only | `block-catalog` skill, audit mode |

Proof, by the `block-catalog` skill § 4, run on the whole tree on 2026-12-28:
`blocks:check` (244 blocks after the merge of `main`), `vocabulary:check`, `dates:check`,
`domains:check`, `test:registry` (90 tests), `test:blocks` (420 tests),
`typecheck`, `storybook:typecheck`, the stories of the five groups in the light
theme (38 tests), `ui:build`, `build:registry`, `public-api:check` and `test:consumer:registry`
(229 blocks installed and type-checked against the packed `@tc96/ui`) pass.

The owner said yes to the public names on 2026-12-28, and
`bun run public-api:check --record` wrote them. The baseline was behind the
catalog, so the same run also recorded eleven blocks added before this spec
(`campaigns-3`, `campaign-widget-1` and `-2`, `record-dialog-campaigns-1` to
`-4`, `record-single-campaigns-1`, `record-single-finance-1` to `-3`) and the
names `RecordGroupCollapsibleItem`, `SingleShellSections` and
`recordPreview1CampaignSchema` with their types. No name left the baseline.

Two things did not:

- `bun lint` did not run. The container has Bun 1.4.5 and the repository pins
  1.5.0, the first version with that command. CI lints the change.
- In the dark theme the story `FinanceWidget7` fails the contrast check of axe
  (`text-destructive-foreground`). This delivery did not touch that block; the
  eleven new stories pass in both themes.

## 7. Decisions

- **F-1.** The new data blocks enter the group `finance`, as `finance-6` did,
  and not a group per entity. `card` is a layout word `blocks:check` refuses
  (`BLOCK-27`), and one group keeps the shared parts of the finance blocks in one
  `shared` folder (`BLOCK-19`).
- **F-2.** "Subscriptions" is the plan of the app, under Settings, which
  `settings-account-2` and `-3` cover. The recurring bills a person pays are
  transactions.
- **F-3.** "Lista de desenhos" in the request is read as "lista de desejos": the
  wishlist.
- **F-4.** No new record dialog in this delivery: the owner asked for pages. The
  create and edit gestures of the new blocks leave through `onAction`.
- **F-5.** Investments get one data block. The page of a portfolio is that block
  beside the widgets the catalog has (`finance-widget-9`, `-10`, `-4`, `-7`).
- **F-6.** No new category and no new domain.

## 8. Open questions

- Which items of § 5 the owner wants fixed, and in which release. R-1, R-2 and
  R-3 decide whether the Transactions page is a refactor of `finance-1` and its
  dialog or a new number of each.
- Subscriptions: a block for the payment method and the cancel, and one for the
  plans to choose from, or more props on `settings-account-2`.
- My Account: a settings block for the change of password and the second
  factor.
- The dialogs the new pages call and the catalog lacks: an account, a card, a
  budget line, a trade, a wish.
- Account types: `finance-7` shows a savings account under Bank and a treasury
  bond under Other. Adding checking, savings, wallet and investment is a change
  of the vocabulary in `packages/primitives`.
- The states the vocabulary lacks and the new blocks write themselves: future
  and partly paid of an invoice (`finance-8`, `-9`), and on time, late and
  reached of a goal (`finance-11`; paused comes from the vocabulary).
- `finance-10`: a line used exactly in full, such as the rent, reads "Near the
  limit" by AC-11. A third state, used in full, would end that.
- `settings-workspace-3`: by AC-16 a private workspace follows the day saved in
  the profile and only the home has its own day. The block gives every workspace
  the select; a boolean per workspace would follow AC-16.
- What the patterns lack, found by the writers: a tone on `Meter`, a narrow
  layout on `StatList`, a total row in the table of `Collection`, a second bar
  per category in `CategoryBarChart`, a select callback on a chart, a unit on
  `TrendIndicator`, and the save bar that `inventory-1` and `finance-10` both
  carry.
- The dark theme failure of `FinanceWidget7` of § 6.
