---
capability: finance-unified-block
plan: 0004
owner: project-manager
status: Draft
appetite: large, two implementation sessions (PR 2, built after PR 1)
inputs: ../design.md (sections 8, 7.1 to 7.3 for PR 2); owner answers to G1, G5, G6, G7, G8
---

### Alterado em 2026-12-01

- Decisão do dono: os diálogos financeiros são registros da entidade Finance, não do Legal. Em vez de estender o `LegalRecordDialog`, o plano cria o bloco único `packages/ui/src/blocks/application/record-dialog/finance/` (item de registry `record-dialog-finance`, `FinanceRecordDialog`). O `record-dialog/legal` volta ao estado do HEAD (só `matters`). O arquivo foi renomeado de `0004-legal-finance-records.md`.
- Nas tarefas abaixo, `LegalRecordDialog*`, `legal-record-*` e `record-dialog/legal` foram trocados por `FinanceRecordDialog*`, `finance-record-*` e `record-dialog/finance`. A seção "Facts" continua descrevendo o `LegalRecordDialog` como ele é no HEAD (de onde o motor foi derivado).
- T1 passa a ser "criar o motor genérico no bloco novo" (união por `context` e `category`, rascunho genérico), sem tocar no Legal. T2 a T4 (`entries`, `caseExpenses`, `alvaras`) valem como estão; o bloco ganha ainda os contextos `clientMoney`, `payments` e `statementAdjustments` e as categorias `lawtech`, `fintech` e `saas` (ver `../design.md` 8.0). A conta tem `type` (`bank`, `cash`, `credit_card`, `other`), com a regra do cartão em `accounts.ts`; os rótulos ficam em `labels.ts` e `vocabulary.ts`.
- T6 (registry e documentos): `record-dialog-finance` entra em `blockNames` e `blockSources` ao lado dos dois blocos `record-group-finance-4` e `-5`; a linha `:51` do `blocks/AGENTS.md` fica como no HEAD e ganha uma linha nova para `record-dialog/finance`; o baseline da API pública ganha `block:record-dialog-finance` e os dois grupos, e `block:record-dialog-legal` não muda. `itemCompanions.finance` não é editado aqui (fica no branch do `data/finance`, que deve apontar para `['record-dialog-finance']`).

### Inputs

| File | Status |
| --- | --- |
| `../design.md` | section 8 (dialog contexts, record group blocks), 7 (registry and docs) |
| `0001` to `0003` | PR 1 merged first |
| Lemind (read-only reference) | `apps/admin/src/features/finance/forms/entry-draft.ts`, `forms/alvara-draft.ts`, `components/entry-create-dialog.tsx`, `case-expense-dialog.tsx`, `alvara-dialog.tsx`, `case-expenses-group.tsx`, `alvara-accounting-group.tsx` |

### Facts

- `LegalRecordDialog` picks its definition with `legalMatterRecordDialog[formId]` whatever `context` says (`packages/ui/src/blocks/application/record-dialog/legal/legal-record-dialog.tsx:144`); `LegalRecordDialogContext` is `'matters'` (`types.ts:5`); the values are closed (`types.ts:49-62,87-90`); the form seeds from `emptyLegalRecordDialogValues` (`options.ts:40-57`) and saves through `onSave(values, { mode, source })` (`legal-record-form.tsx:93-106`).
- A form with one section renders without accordion (`legal-record-sections.tsx:122-123`); rows may depend on another field (`visibleWith`, `legal-record-sections.tsx:36-38`).
- The row model is `LegalRecordDialogRow` with controls `text | select | creatable | person | toggle` (`contexts/definition.ts:9-25`); `LegalRecordControl` renders them with the property displays (`legal-record-controls.tsx:26-101`).
- Record group blocks extend `RecordGroupBlockProps`, root `<RecordGroup {...recordGroupShell(props, labels, size)}>`, English defaults (`record-group/shared/types.ts:14-30`, `record-group-shell.ts`, `finance/record-group-finance-2/record-group-finance-2.tsx:69-87`).
- The Despesas and Prestação de contas groups of the lemind are the sources of the two new blocks (`case-expenses-group.tsx`, `alvara-accounting-group.tsx`).

### Tasks

- [ ] **T1 · Make the dialog engine context-generic [ENGINEERING]**
  - **Owner:** `tc96:react-developer`
  - **Depends on:** owner answer to G1
  - **Scope:** `packages/ui/src/blocks/application/record-dialog/finance/{types.ts,options.ts,finance-record-dialog.tsx,finance-record-form.tsx,finance-record-sections.tsx,finance-record-controls.tsx,contexts/definition.ts}`.
  - **Steps:**
    1. `types.ts`: `FinanceRecordDialogContext = 'alvaras' | 'caseExpenses' | 'entries' | 'matters'`; `FinanceRecordDialogProps` becomes the union of `FinanceRecordDialogMattersProps` (today's props, `context: 'matters'`), `FinanceRecordDialogEntriesProps`, `FinanceRecordDialogCaseExpensesProps`, `FinanceRecordDialogAlvarasProps`; `FinanceRecordDialogValue` gains `number`; form ids gain `income | expense | transfer | caseExpense | alvara`.
    2. `contexts/definition.ts`: controls `money`, `date`, `integer`, `files`; form-level `headline?: boolean` and `anchor?: readonly FieldId[]`; row-level `min`, `maxToday` (proposed); keep `visibleWith`.
    3. `finance-record-dialog.tsx`: choose the definition and the form by `context`; the matters path keeps its origin and OAB steps untouched.
    4. `finance-record-form.tsx`, `finance-record-sections.tsx`, `finance-record-controls.tsx`: type by field id generics instead of the matters unions; `money` through `TextProperty editing="inline"` with a copied parse (cents), `date` through `DateProperty` with `YYYY-MM-DD`, `integer` through `TextProperty`, `files` through a file input that keeps `File[]` in the draft; the submit rules (`required`, `anchor`, positive number) come from the definition.
  - **Acceptance:**
    - The existing matters stories and the `onSave` shape of `matters` are unchanged: `bun run typecheck` and `bun run storybook:typecheck` pass with `finance-record-dialog-layouts.tsx` untouched.
    - `grep -rn "financeRecordDialogContexts" packages/ui/src/blocks/application/record-dialog/finance` only matches the context map and `contexts/matters.ts`.
    - The block imports no other block; dates go through `@tc96/core/helpers/date` only.
  - **Evidence:** `bunx biome check packages/ui/src/blocks/application/record-dialog/finance` exit 0.
  - **Out of this Task:** the three new contexts (T2 to T4).

- [ ] **T2 · `entries` context [ENGINEERING]**
  - **Owner:** `tc96:react-developer`
  - **Depends on:** T1, owner answer to G6 and G7
  - **Scope:** `contexts/entries.ts`, `labels.ts`, `options.ts`, `types.ts`, `index.ts`.
  - **Steps:** definitions `income`, `expense`, `transfer` with the rows of `design.md` 8.2 (icons from Phosphor, controls, `required`, `anchor: ['contract', 'target']` for income, `visibleWith: 'contract'` for `feeType`); catalogs `accounts`, `categories` (filtered by direction), `costCenters`, `payers`, `targets`, `contracts`, `owners`; `feeType` options exclude `success`; defaults (`owner` = `currentUserId`, `installments` = 1, dates from the `today` prop); transfer requires `fromAccount !== toAccount`; labels `forms.income|expense|transfer` and `fields.*` in pt-BR (`Valor`, `Vencimento`, `Pagador`, `Contrato`, `Tipo de honorário`, `Caso ou processo`, `Categoria`, `Centro de custo`, `Conta`, `Responsável`, `Parcelas`, `De`, `Para`, `Data`); `onSave(values, { mode, kind })`.
  - **Acceptance:**
    - Income without payer, or without contract and target, keeps the submit disabled; expense without target or category keeps it disabled; transfer to the same account keeps it disabled.
    - `feeType` never offers Êxito.
    - A transfer form has no title field.
  - **Evidence:** `bunx biome check packages/ui/src/blocks/application/record-dialog/finance` exit 0; plays in 0005.

- [ ] **T3 · `caseExpenses` context [ENGINEERING]**
  - **Owner:** `tc96:react-developer`
  - **Depends on:** T1
  - **Scope:** `contexts/case-expenses.ts`, `labels.ts`, `types.ts`, `index.ts`.
  - **Steps:** form `caseExpense` with `title`, `account` (required), `category`, `costCenter`, `reimbursable` (`toggle`, disabled with a hint when `canReimburse === false`), `amountCents` (required, > 0), `paidOn` (`date`, not after `today`), `receipts` (`files`); `target: { id, label }` becomes `titleAncestor`; `onSave(values)` receives `receipts` as `File[]` and the block never uploads; a thrown error shows in the dialog as for matters.
  - **Acceptance:**
    - The submit is disabled until description, account and a positive amount exist.
    - `reimbursable` is off and disabled when `canReimburse` is false.
    - The labels read "Nova despesa", "Adicionar despesa" and "Adicionando…".
  - **Evidence:** `bunx biome check packages/ui/src/blocks/application/record-dialog/finance` exit 0.

- [ ] **T4 · `alvaras` context [ENGINEERING]**
  - **Owner:** `tc96:react-developer`
  - **Depends on:** T1, owner answer to G5
  - **Scope:** `contexts/alvaras.ts`, `finance-record-alvara-division.tsx` (new), `labels.ts`, `types.ts`, `index.ts`.
  - **Steps:** form `alvara` without headline (`amountCents`, `receivedOn`, `account`, `sucumbenciaCents`, `sucumbenciaPayer`, `alvaraNumber`); props `lawsuit`, `accounts`, `sucumbenciaPayers`, `division`, `divisionLoading`, `divisionError`, `previewDelayMs` (250), `onPreview(input)`, `onSave(values, division)`; call `onPreview` only when the amount is above zero and the date is filled, debounced, and never twice for the same input; render the division as an ordered list "Divisão do alvará" with editable success fee, sucumbência, remainder amount and due date and removable reimbursements; the block computes nothing; submit "Confirmar divisão" disabled without `division`, while loading or without `remainder.dueOn`.
  - **Acceptance:**
    - `grep -rniE "percent|\* 0\.|/ 100" packages/ui/src/blocks/application/record-dialog/finance/contexts/alvaras.ts packages/ui/src/blocks/application/record-dialog/finance/finance-record-alvara-division.tsx` prints nothing (no arithmetic on the division; `percent` appears only as a label read from the prop, so the pattern excludes labels by review).
    - The `onSave` division carries the reviewed lines, not the original prop.
  - **Evidence:** `bunx biome check packages/ui/src/blocks/application/record-dialog/finance` exit 0.

- [ ] **T5 · `RecordGroupFinance4` and `RecordGroupFinance5` [ENGINEERING]**
  - **Owner:** `tc96:react-developer`
  - **Depends on:** owner answer to G8
  - **Scope (create):** `packages/ui/src/blocks/application/record-group/finance/record-group-finance-4/{index.ts,record-group-finance-4.tsx}` and `record-group-finance-5/{index.ts,record-group-finance-5.tsx}`.
  - **Steps:** types, English default labels, component as in `design.md` 8.5; root `<RecordGroup {...recordGroupShell(props, labels, size)}>`; rows lead with `IconFrame` `xs`; block 4 title with the date and the receipts count after it, trailing only amount and `RecordGroupRowMenu`; block 5 one item per alvará, trailing amount, status badge (neutral when reversed) and menu, lines below; `onOpen`, `onExpenseAction` / `onAlvaraAction`.
  - **Acceptance:**
    - Neither block imports a block (`bun run boundaries:check`); both import the group's `shared/` only.
    - The trailing of a row never has more than amount, a badge and the menu (the half-row cap at 420px, `blocks/AGENTS.md:53`).
    - Blocks 1 to 3 have no diff: `git diff --stat packages/ui/src/blocks/application/record-group/finance/record-group-finance-1 .../record-group-finance-2 .../record-group-finance-3` prints nothing.
  - **Evidence:** `bunx biome check packages/ui/src/blocks/application/record-group/finance` exit 0.

- [ ] **T6 · Registry, baseline, AGENTS.md for PR 2 [DOCS]**
  - **Owner:** `tc96:agents-md`
  - **Depends on:** T2 to T5
  - **Scope:** `packages/registry/src/manifest.ts`, `docs/architecture/public-api-exports.json`, `packages/ui/src/blocks/AGENTS.md` (`:51`, `:53`).
  - **Steps:** add `record-group-finance-4` and `record-group-finance-5` to `blockNames` and `blockSources` beside lines 222-224 and 447-452; `bun scripts/verify-public-api.ts --record`; edit `:51` (the three new contexts and their props in the same style as the `matters` text) and `:53` (finance 4 despesas do caso, 5 alvarás).
  - **Acceptance:** `bun test --isolate packages/registry/src` passes; the baseline lists the two new blocks and the new `block:record-dialog-finance` exports; the AGENTS rows name no file list or prop list.
  - **Evidence:** `bun run verify:public-api` exit 0.

### Verify (scoped)

```bash
bunx biome check packages/ui/src/blocks/application/record-dialog/finance packages/ui/src/blocks/application/record-group/finance packages/registry/src
bun run typecheck
bun run storybook:typecheck
bun run check:ui-registry && bun run boundaries:check && bun run overrides:check && bun run vocabulary:check && bun run dates:check
bun test --isolate packages/registry/src
bun run verify:public-api
```

### Open gaps

Design G1, G5, G6, G7 and G8 block T1, T2, T4 and T5; G9 decides whether anything is done for blocks 1 to 3.
