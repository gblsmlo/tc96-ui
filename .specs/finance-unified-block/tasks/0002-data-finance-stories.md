---
capability: finance-unified-block
plan: 0002
owner: project-manager
status: Draft
appetite: medium, one implementation session (PR 1)
inputs: ../design.md (sections 3.1, 9.1); tasks/0001 (the block must exist)
---

### Inputs

| File | Status |
| --- | --- |
| `../design.md` | sections 3.1 (files removed), 9.1 (pages and plays) |
| `0001-data-finance-block.md` | T1 to T5 done before the stories compile |
| `apps/storybook/src/blocks/data/legal/**` | the model: `api-reference.mdx`, `api-reference.stories.tsx`, `playground.stories.tsx`, `layouts.stories.tsx`, `legal-controls.ts`, `legal-layouts.tsx`, `legal-saved-views.ts`, `fixtures/` |

### Facts

- Legal's stories have the pages API Reference, Playground and Layouts and no Usages (`packages/ui/src/blocks/AGENTS.md:95`); Layouts has one story per context rendered in `<div className="h-svh p-6">` (`apps/storybook/src/blocks/data/legal/layouts.stories.tsx:16-22`). They have no `play` today; finance adds plays (owner decision, 2026-11-30).
- The old `finance-4` stories show the play style to keep: `expect`, `fn`, `screen`, `userEvent`, `waitFor`, `within` from `storybook/test` (`apps/storybook/src/blocks/data/finance/finance-4/behavior.stories.tsx:1-109`).
- The old fixtures and the mocks are imported only by the old stories (see 0001 Facts), so T3 can delete them with the old story folders.

### Tasks

- [ ] **T1 · Fixtures in pt-BR [ENGINEERING]**
  - **Owner:** `tc96:storybook-write`
  - **Depends on:** 0001 T5
  - **Scope (create):** `apps/storybook/src/blocks/data/finance/fixtures/finance.ts`, `fixtures/owners.ts`, `fixtures/saved-views.ts`.
  - **Steps:** one fixture list per context (`entries` with every kind, fee type and situation, rows with and without `canEdit`, `canEditDue`, `canEditAmount` and `canSettle`; `receivables` with `chargeAction` `issue`, `reissue` and `null`, one `canContact: false`; `statement` with an `opening` line, an inflow, an outflow, a transfer and one `entryId: null`, plus a `FinanceStatementSummary`; `clientMoney`; `payments` with Pix, boleto and card, one of each status), the catalogs (`accounts`, `categories`, `periods`, `owners`), the counts per view, and saved views. Law-firm vocabulary (honorários, custas, alvará, sucumbência, repasse), Brazilian names, amounts in cents. Reuse the ids the old plays asserted (`lanc-102`) only when the new play needs them.
  - **Acceptance:** no English text in a fixture; every context has at least one record per branch the plays below assert.
  - **Evidence:** `bun run storybook:typecheck` exit 0.

- [ ] **T2 · Pages and helpers [ENGINEERING]**
  - **Owner:** `tc96:storybook-write`
  - **Depends on:** T1
  - **Scope (create, under `apps/storybook/src/blocks/data/finance/`):** `api-reference.mdx`, `api-reference.stories.tsx`, `playground.stories.tsx`, `layouts.stories.tsx`, `finance-controls.ts`, `finance-layouts.tsx` (`ComposedFinance`), `finance-saved-views.ts`.
  - **Steps:**
    1. `api-reference.stories.tsx`: `title: 'Blocks/Data/Finance/API Reference'`, tags `['!autodocs', '!dev']`, story `Anatomy`, `component: Finance`.
    2. `api-reference.mdx`: modeled on `legal/api-reference.mdx`: the contexts and what each lists, the data block contract, the table of visible and hidden columns per context, the props table (shared, then per context), the records table, exports, the Exportar rule (before the create button; `onExportSelected` as an ActionBar item; "Exportar mês" in the statement), no search.
    3. `finance-controls.ts` and `playground.stories.tsx` (`Blocks/Data/Finance/Playground`, tags `['!autodocs']`): controls `context`, `state`, `bulkActions`, `editable`, `openable`, `paginated`, `savedViews`, `viewCounts`, `headerActions`, `exportable`, `groupBy`, `catalogsLoading`, each with a description as in `legal-controls.ts:38-102`.
    4. `finance-layouts.tsx`: `ComposedFinance` keeps the view, sort, filters, selection, page, grouping and visible columns in local state (as `legal-layouts.tsx` does), so the page reacts without a server, and passes `records` already filtered by the story (the block does not).
    5. `layouts.stories.tsx` (`Blocks/Data/Finance/Layouts`): one story per context, `Entries`, `Receivables`, `Statement`, `ClientMoney`, `Payments`, plus `EntriesPending` and `EntriesError` (design G10).
  - **Acceptance:**
    - The three pages render under `Blocks/Data/Finance` with no `Finance` node and no Usages page.
    - Every story file sets `tags: ['!autodocs']`.
    - `grep -rn "msw" apps/storybook/src/blocks/data/finance` prints nothing (no network in these stories).
  - **Evidence:** `bunx biome check apps/storybook/src/blocks/data/finance` exit 0; `bun run storybook:typecheck` exit 0.

- [ ] **T3 · Plays [ENGINEERING]**
  - **Owner:** `tc96:storybook-test`
  - **Depends on:** T2
  - **Scope:** the `play` of each story in `layouts.stories.tsx` (and nothing else).
  - **Steps:** write the plays of `design.md` 9.1, one `play` per guarantee, each story at most a few awaits:
    - `Entries`: sign by direction (`data-slot="finance-amount"` with `data-direction`); selecting a row opens the "Ações dos lançamentos selecionados" bar and Quitar calls `onBulkSettle`; a row without `canSettle` keeps Quitar disabled; picking A receber calls `onViewChange('receivable')` and the story hides outflows; Vencimento edit calls `onDueChange`; Valor edit calls `onAmountChange` and a zero is ignored; Exportar precedes Novo lançamento in the toolbar and calls `onExport`; Salvar preferência reports `{ context, groupBy, sort, visibleColumns }` with no `mode`; no search field.
    - `Receivables`: row menu items per `chargeAction`; Cobrar disabled without `canContact`; Marcar cobrado in the bar calls `onMarkCollected`; the truncated notice shows.
    - `Statement`: the four summary values; "Exportar mês" calls `onExport`; `exportError` shows the alert and its retry; a line with no `entryId` does not open.
    - `ClientMoney`: one row per client with its Saldo; click calls `onOpen`.
    - `Payments`: no Canal or Risco header; the three methods; Estornar and Sinalizar call their callbacks; Exportar item calls `onExportSelected`.
    - `EntriesPending`: the busy "Carregando lançamentos" status shows and Exibição does not. `EntriesError`: the error title shows and Tentar novamente calls `onRetry`.
  - **Acceptance:** every callback assertion uses `fn()` from `storybook/test`; no `bun test` file is added (interface tests live in Storybook, `AGENTS.md`).
  - **Evidence:**

    | Command | Expected reading |
    | --- | --- |
    | `cd apps/storybook && bunx vitest run --project=storybook src/blocks/data/finance` | all pass, zero axe violations |

    Run once; before it, check that no other Storybook or vitest process is running (`pgrep -fl "storybook|vitest"`), and run one process at a time.

- [ ] **T4 · Delete the old stories, fixtures and mocks [ENGINEERING]**
  - **Owner:** `tc96:react-developer`
  - **Depends on:** T3
  - **Scope (delete):** `apps/storybook/src/blocks/data/finance/finance-1/`, `finance-2/`, `finance-3/`, `finance-4/`, `apps/storybook/src/blocks/data/finance/fixtures/finance-{1,2,3,4}.ts`, `apps/storybook/src/mocks/finance-1.ts`, `finance-2.ts`, `finance-3.ts`.
  - **Acceptance:**
    - `grep -rIn "finance[123]Handlers\|mocks/finance\|data/finance/finance-[1-4]\|fixtures/finance-[1-4]" apps packages docs scripts --exclude-dir=node_modules` prints nothing.
    - `ls apps/storybook/src/blocks/data/finance` lists the new files and `fixtures/` only.
  - **Evidence:** `bun run storybook:typecheck` exit 0; `bun run storybook:lint` exit 0.

### Verify (scoped)

```bash
bunx biome check apps/storybook/src/blocks/data/finance apps/storybook/src/mocks
bun run storybook:typecheck && bun run storybook:lint
bun run check:ui-registry && bun run boundaries:check && bun run overrides:check && bun run vocabulary:check && bun run dates:check
cd apps/storybook && bunx vitest run --project=storybook src/blocks/data/finance
```

The path filter `src/blocks/data/finance` matches only that folder (vitest filters by substring of the file path; `src/blocks/data/finance` has no sibling that starts the same way). Confirm the list with `bunx vitest list --project=storybook src/blocks/data/finance` before running. The full Storybook run is CI's.

### Open gaps

Design G10 (state stories) and G2 (the "Cobrança" title) change names in these stories.
