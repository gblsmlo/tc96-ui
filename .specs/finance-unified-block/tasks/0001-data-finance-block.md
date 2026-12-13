---
capability: finance-unified-block
plan: 0001
owner: project-manager
status: Draft
appetite: large, one implementation session per step group (PR 1)
inputs: ../design.md (sections 2 to 6), approved by the owner on 2026-11-30
---

### Inputs

| File | Status |
| --- | --- |
| `../design.md` | the contract of this plan: sections 2 (decisions), 3 (old to new), 4 (common contract), 5 (contexts), 6 (props) |
| `../requirements.md`, `../user-experience.md` | not needed: the owner gave the behavior in the conversation of 2026-11-30 and `design.md` records it |
| `../../adr/NNNN-<slug>.md` | none; ADR 0009 (blocks layer) is read, not changed |

### Facts

- `packages/ui/src/blocks/data/legal/` is the model: `legal.tsx:14-83` dispatches, `legal-collection.tsx:73` is the generic collection, `contexts/definition.ts:76-106` is `LegalDefinition`, `legal-toolbar.tsx:234-259` mounts `DataCollectionSettingsToolbar` with `actions`.
- `scripts/check-boundaries.ts:53-57` treats `data/<group>` as one block only when `data/<group>/index.ts` exists, and then its subfolders (`contexts/`) belong to it.
- `data/finance/` has no `index.ts` today; it holds `finance-1` to `finance-4` (`packages/ui/src/blocks/data/finance/`).
- Only `apps/storybook/src/blocks/data/finance/**/usages.stories.tsx` import `apps/storybook/src/mocks/finance-{1,2,3}.ts` (`grep -rIn "finance[123]Handlers" apps/storybook`), so deleting both together leaves no dangling import.
- The ViewSettings mode tabs render only with two or more modes (`packages/ui/src/patterns/view-settings/components/view-settings.tsx:84,98`: `modes = []`, `hasModeTabs = modes.length > 1`), so `finance-toolbar.tsx` omits `mode` and `modes`.
- `DataCollectionFrame` has `notice`, `toolbar` and `subheader` slots (`packages/ui/src/blocks/data/shared/collection/data-collection-frame.tsx:11-17,35-39`).

### Tasks

- [ ] **T1 · Scaffold the `Finance` block from the Legal files [ENGINEERING]**
  - **Owner:** `tc96:react-developer`
  - **Depends on:** none
  - **Inputs:** `design.md` sections 3.1, 4.1, 4.3, 4.4, 4.5; `packages/ui/src/blocks/data/legal/**`
  - **Scope (create, all under `packages/ui/src/blocks/data/finance/`):** `index.ts`, `finance.tsx`, `finance-collection.tsx`, `finance-toolbar.tsx`, `finance-fields.tsx`, `finance-filter-submenu.tsx`, `finance-options.ts`, `finance-selection-actions.tsx`, `finance-skeleton.tsx`, `labels.ts`, `types.ts`, `contexts/definition.ts`.
  - **Steps (in order):**
    1. `types.ts`: copy the shape of `legal/types.ts`, rename `Legal*` to `Finance*`, then apply `design.md` sections 4.3 to 6 (no `mode`, `FinanceGroupBy = 'kind' | 'owner' | 'stage'`, `FinancePreference` without `mode`, `FinanceRecordBase { id; title; readOnly? }`, one record, column id, view and sort union per context, `FinanceProps` as the union of five).
    2. `finance-options.ts`: contexts list, kind/direction maps, appearances through `defineStatusAppearance` from `@tc96/primitives/lib/vocabulary` (situation, charge status, payment status), `pickFinance`, groupings.
    3. `labels.ts`: `defaultFinanceLabels`, `resolveFinanceLabels`, `labels.contexts.<context>`; pt-BR texts from `design.md` 4.4 and 5; `export: 'Exportar'`, `contexts.statement.export: 'Exportar mês'`.
    4. `contexts/definition.ts`: `FinanceDefinition`, `FinanceField`, `FinanceFieldContext`, `financeField`, `financeFixedStages`.
    5. `finance-fields.tsx`: `FinanceAmountField` (sign by direction, `data-slot="finance-amount"`, `data-direction`, accessible name from `labels.amountName`, inline edit with `TextProperty editing="inline"` and a copied `parseFinanceAmount`), `FinanceDueField` (`DateProperty` with a `YYYY-MM-DD` value, read-only through `DataDate`), text, people, owner and stage fields (copy `legal-fields.tsx`). Dates only through `@tc96/core/helpers/date`.
    6. `finance-filter-submenu.tsx`: copy `legal-filter-submenu.tsx` renamed.
    7. `finance-skeleton.tsx`: copy `legal-skeleton.tsx`.
    8. `finance-selection-actions.tsx`: `createEntriesSelectionActions` (Quitar com submenu de contas, Atribuir a, Exportar), `createReceivablesSelectionActions`, `createPaymentsSelectionActions` (Estornar, Sinalizar, Exportar); each item calls its callback with the selected ids and then `onDone`.
    9. `finance-toolbar.tsx`: copy `legal-toolbar.tsx` and remove modes, pole, situation, archived, client and tag filters; keep Exibição (Ordenar, Agrupar), Filtros (stage, owner, `extraFilters`), `ViewSettingsFieldSection` for Colunas exibidas and Salvar preferência; `actions` holds Exportar (when `onExport`) then the create button (when `onCreate`). Never import from `../legal`.
    10. `finance-collection.tsx`: copy `legal-collection.tsx`, force `mode="table"`, keep `useControllable` pairs, `useDataTable`, `CollectionPagination`, `ActionBar`; add `getRowCanOpen`, `rowActions` column, and props `subheader`, `notice`, `selectionActions`, `extraFilters`, `onExport` that the dispatch builds; `data-block="finance"`, `data-context`.
    11. `finance.tsx`: `switch (props.context)` mounting `FinanceCollection` with a definition per context (as `legal.tsx:14-83`); export `financeDefaultVisibleColumns` and `financeViews`.
    12. `index.ts`: exports as in `design.md` 3.2 (the public list is final only after T4 and T5 settle the type names).
  - **Acceptance:**
    - `grep -rn "from '\.\./legal\|blocks/data/legal" packages/ui/src/blocks/data/finance` prints nothing.
    - `grep -rn "Intl.DateTimeFormat\|toLocaleDateString\|toLocaleTimeString" packages/ui/src/blocks/data/finance` prints nothing.
    - No file in the folder imports `kanban`, `list-view`, `data-grid` or `calendar` patterns, and `DataCollection` is mounted with `mode="table"` only.
    - The folder has no comment lines (`AGENTS.md`, Code conventions).
  - **Evidence:**

    | Command | Expected reading |
    | --- | --- |
    | `bunx biome check packages/ui/src/blocks/data/finance` | exit 0 |
    | `bun run typecheck` | exit 0 (after T2 to T5 and T6 remove the old folders) |
  - **Out of this Task:** the five context files (T2 to T5), deletions (T6).

- [ ] **T2 · `entries` context [ENGINEERING]**
  - **Owner:** `tc96:react-developer`
  - **Depends on:** T1
  - **Inputs:** `design.md` 5.1; `finance-3-entries*.tsx`, `finance-4-*.tsx`, `finance-3-options.ts:45-91`
  - **Scope:** `contexts/entries.tsx`; the entries branches of `finance-selection-actions.tsx`, `finance.tsx` and `labels.ts`.
  - **Steps:** columns, default visible columns, `settingsColumns`, `sorts` (`due`, `amount`, `updated`, `payer`), views (`all`, `receivable`, `payable`), `stageColumn: 'situation'`, `getStageId`, `getOwnerId`, `extraFilters` (Tipo, Tipo de honorário, Conta), in-row Vencimento and Valor edit guarded by `canEditDue ?? canEdit` and `canEditAmount ?? canEdit`, Responsável through `onOwnerChange`; bulk Quitar (only `canSettle` rows, disabled without accounts), Atribuir a (only `canEdit` rows) and Exportar.
  - **Acceptance:**
    - Income kinds show `+`, expense kinds show `-`, `transfer` shows no sign, and the sign survives with no color (`data-direction` and `labels.amountName`).
    - A row without `canEditDue` and `canEdit` renders Vencimento read-only; the same for Valor.
    - Committing an amount of 0 or an unparsable text does not call `onAmountChange`.
    - `entries` never calls `onStageChange` (the situation is read-only) and has no `onBulkStageChange` in its props type.
  - **Evidence:** `bunx biome check packages/ui/src/blocks/data/finance` exit 0; plays in task 0002.
  - **Out of this Task:** account and category editing (design G3).

- [ ] **T3 · `receivables` and `statement` contexts [ENGINEERING]**
  - **Owner:** `tc96:react-developer`
  - **Depends on:** T1
  - **Inputs:** `design.md` 5.2, 5.3; `finance-3-receivables*.tsx`, `finance-3-statement*.tsx`
  - **Scope:** `contexts/receivables.tsx`, `contexts/statement.tsx`, their branches in `finance-selection-actions.tsx`, `finance.tsx`, `labels.ts`.
  - **Steps:** receivables: columns, `rowActions` menu (Cobrar, Marcar cobrado, Emitir, Reemitir), charge stage mapping, `truncated` notice, bulk Marcar cobrado. Statement: columns, `getRowCanOpen` by `entryId`, Conta and Período filters, `summary` rendered in `subheader` (Saldo inicial, Entradas, Saídas, Saldo final), `exporting`, `exportError` notice with "Tentar de novo", export label "Exportar mês"; no selection.
  - **Acceptance:**
    - Emitir cobrança appears only for `chargeAction === 'issue'`, Reemitir only for `'reissue'`.
    - Cobrar is disabled for `canContact === false`.
    - `statement` has no select column and no ActionBar; a line with `entryId: null` is not openable.
    - `FinanceStatementSummary` carries `openingBalanceCents`, `inflowCents`, `outflowCents`, `closingBalanceCents`.
  - **Evidence:** `bunx biome check packages/ui/src/blocks/data/finance` exit 0.

- [ ] **T4 · `clientMoney` and `payments` contexts [ENGINEERING]**
  - **Owner:** `tc96:react-developer`
  - **Depends on:** T1
  - **Inputs:** `design.md` 5.4, 5.5; `finance-2-columns.tsx`, `finance-2-selection-actions.tsx`, `finance-2-options.ts`
  - **Scope:** `contexts/client-money.tsx`, `contexts/payments.tsx`, `finance-selection-actions.tsx`, `finance.tsx`, `labels.ts`.
  - **Steps:** clientMoney columns (`title`, `balance`); payments columns (`title`, `client`, `amount`, `status`, `method`, `date`), status through `defineStatusAppearance` (`settled` done, `pending` todo, `refunded` canceled, `failed` blocked), method Pix, Boleto, Cartão with `lastFour` for `card` only, Método and Status filters, bulk Estornar, Sinalizar, Exportar.
  - **Acceptance:**
    - No `channel`, `risk`, Apple Pay, Google Pay or PayPal anywhere: `grep -rniE "apple|paypal|google-pay|risk|channel" packages/ui/src/blocks/data/finance` prints nothing.
    - `bun run vocabulary:check` passes with no new exception.
  - **Evidence:** `bunx biome check packages/ui/src/blocks/data/finance` exit 0.

- [ ] **T5 · Barrel and public types [ENGINEERING]**
  - **Owner:** `tc96:react-developer`
  - **Depends on:** T2, T3, T4
  - **Scope:** `index.ts` only.
  - **Steps:** export `Finance`, `financeContexts`, `financeViews`, `financeDefaultVisibleColumns`, the column lists, the status and kind constants, and every public type (`FinanceProps`, one `Finance<Context>Props`, records, column, view and sort unions, `FinancePreference`, `FinanceLabels`, `FinanceLabelsOverride`).
  - **Acceptance:** nothing in `contexts/*` or `finance-*.tsx` is exported unless listed in `design.md` 3.2; the stories (0002) import only from `@tc96/blocks/data/finance`.
  - **Evidence:** `bun run typecheck` exit 0.

- [ ] **T6 · Delete the numbered blocks [ENGINEERING]**
  - **Owner:** `tc96:react-developer`
  - **Depends on:** T5 and task 0002 (the stories stop importing the old paths)
  - **Scope (delete):** `packages/ui/src/blocks/data/finance/finance-1/`, `finance-2/`, `finance-3/`, `finance-4/`.
  - **Acceptance:**
    - `ls packages/ui/src/blocks/data/finance` lists `index.ts`, the `finance*.ts(x)` files, `labels.ts`, `types.ts` and `contexts/` only.
    - `grep -rIn "data/finance/finance-[1-4]" packages apps docs scripts --exclude-dir=node_modules` prints nothing.
  - **Evidence:** `bun run boundaries:check` exit 0.

### Verify (scoped, repo `AGENTS.md`)

```bash
bunx biome check packages/ui/src/blocks/data/finance
bun run typecheck
bun run storybook:typecheck
bun run check:ui-registry && bun run boundaries:check && bun run overrides:check && bun run vocabulary:check && bun run dates:check
bun run verify:public-api
```

`bun run test:blocks` is not needed: the block has no `bun test` (interface tests are plays). The full gate is CI's; say what ran in the PR.

### Open gaps

Design G1 to G11 apply; this plan needs G3, G4 and G11 answered before T2 and T3 start.
