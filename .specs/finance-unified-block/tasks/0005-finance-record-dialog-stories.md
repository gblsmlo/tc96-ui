---
capability: finance-unified-block
plan: 0005
owner: project-manager
status: Draft
appetite: medium, one implementation session (PR 2)
inputs: ../design.md (section 9.2); tasks/0004 (the dialog contexts and the two blocks exist)
---

### Alterado em 2026-12-01

- As stories dos diálogos financeiros vão para `apps/storybook/src/blocks/application/record-dialog/finance/` (`Blocks/Application/Record Dialog/Finance`), porque o diálogo agora é o bloco `record-dialog/finance` (`../design.md` 8.0). As stories de `record-dialog/legal` voltam ao HEAD. O arquivo foi renomeado de `0005-legal-finance-records-stories.md`.
- Nas tarefas abaixo, `LegalRecordDialog`, `legal-record-dialog` e `record-dialog/legal` foram trocados pelos nomes do bloco financeiro. A seção "Facts" fica como estava.
- Os grupos `record-group-finance-4` e `-5` abrem o `FinanceRecordDialog` pelo Adicionar, dentro da story (um bloco não importa outro). A story `Usages` com o registro salvo dentro da coleção `data/finance` espera a junção dos branches.

### Inputs

| File | Status |
| --- | --- |
| `../design.md` | section 9.2 (stories and plays of PR 2) |
| `0004-finance-record-dialog.md` | T1 to T5 done before these stories compile |

### Facts

- The Legal record dialog has three pages, `API Reference`, `Playground` and `Layouts` (`apps/storybook/src/blocks/application/record-dialog/legal/`); `ComposedLegalRecordDialog` renders an "Abrir" button and the dialog with fixtures from `apps/storybook/src/blocks/application/record-dialog/fixtures/legal-record-dialog.ts` (`legal-record-dialog-layouts.tsx:130-175`).
- Each record group block has one story file named after the block (`apps/storybook/src/blocks/application/record-group/finance/record-group-finance-{1,2,3}/record-group-finance-{n}.stories.tsx`), built on `fixtures/shell.tsx` (variant, loading, empty, error, View all, filter, add).
- The stories of blocks 1 to 3 are already pt-BR in law-firm vocabulary (`fixtures/finance-entries.tsx:15-27`, `fixtures/billing.ts:22-34`, `fixtures/finance-totals.ts:7-27`); design G9 decides whether they change.
- A block may not import another block, so the composition "group + dialog" lives in the story (owner decision, 2026-11-30).

### Tasks

- [ ] **T1 · Dialog fixtures and controls [ENGINEERING]**
  - **Owner:** `tc96:storybook-write`
  - **Depends on:** 0004 T4
  - **Scope:** `apps/storybook/src/blocks/application/record-dialog/fixtures/finance-record-dialog.ts`, `legal/finance-record-dialog-controls.ts`.
  - **Steps:** add pt-BR fixtures `accounts` (Conta corrente, Caixa), `categories` with `direction`, `costCenters`, `payers`, `targets` (Caso and Processo with prefixed ids), `sucumbenciaPayers`, an alvará `division` (êxito with percent, one reimbursement, sucumbência, repasse with due date) and an edit `values` per context; add `context` and `entryKind` to the controls.
  - **Acceptance:** no English text; the division arrives as a literal object (the story computes nothing).
  - **Evidence:** `bun run storybook:typecheck` exit 0.

- [ ] **T2 · Dialog stories and plays [ENGINEERING]**
  - **Owner:** `tc96:storybook-write`
  - **Depends on:** T1
  - **Scope:** `legal/layouts.stories.tsx`, `legal/finance-record-dialog-layouts.tsx`, `legal/api-reference.mdx`, `legal/playground.stories.tsx`.
  - **Steps:** `Layouts` gains `Entry` (income), `EntryExpense`, `EntryTransfer`, `CaseExpense` and `Alvara`; `ComposedFinanceRecordDialog` branches by `context` and passes the new props; the API Reference gains the contexts table (fields and rules of `design.md` 8.2 to 8.4) and the new props; the Playground gains the `context` and `entryKind` controls. Plays (`storybook/test`, dialog queried through `screen` because it renders in a portal):
    - `Entry`: the submit stays disabled without payer; after payer, description, amount, due date, category and an anchor it enables and `onSave` receives the cents and the `YYYY-MM-DD` date; Tipo de honorário has no Êxito.
    - `EntryExpense`: the submit needs the target and the category.
    - `EntryTransfer`: no title field; the same account in De and Para keeps the submit disabled.
    - `CaseExpense`: the submit needs description, account and amount; Reembolsável is disabled when `canReimburse` is false; `onSave` receives the chosen `File[]`.
    - `Alvara`: `onPreview` is called after amount and date; "Confirmar divisão" is disabled until `division` shows and `onSave` receives the reviewed division; removing a reimbursement removes it from the saved division.
    - The matters stories keep passing unchanged.
  - **Acceptance:** every story file keeps `tags: ['!autodocs']`; the existing five matters stories have no diff in their assertions.
  - **Evidence:**

    | Command | Expected reading |
    | --- | --- |
    | `cd apps/storybook && bunx vitest run --project=storybook src/blocks/application/record-dialog/finance` | all pass, zero axe violations |

- [ ] **T3 · Record group stories [ENGINEERING]**
  - **Owner:** `tc96:storybook-write`
  - **Depends on:** 0004 T5
  - **Scope (create):** `apps/storybook/src/blocks/application/record-group/finance/record-group-finance-4/record-group-finance-4.stories.tsx`, `record-group-finance-5/record-group-finance-5.stories.tsx`, `apps/storybook/src/blocks/application/record-group/finance/layouts.stories.tsx`, fixtures `apps/storybook/src/blocks/application/record-group/fixtures/case-expenses.ts` and `alvaras.ts`.
  - **Steps:** one story per new block in the form of the existing three (title `Blocks/Application/Record Group/Finance/RecordGroupFinance4` and `…5`, `fixtures/shell.tsx` controls, a `play` of its own); a `Layouts` page (`Blocks/Application/Record Group/Finance/Layouts`) with `CaseExpensesWithDialog`, `AlvarasWithDialog` and `EntriesWithDialog`, each rendering the group and, on Adicionar (`onAdd`, and `addItems` for the entries menu), opening `FinanceRecordDialog` of the matching context. Plays:
    - Block 4: the region is named "Despesas do caso" with the count; the row has the date and the receipts count after the title and only amount and menu on the right (trailing width ≤ 210px, half of 420px); the menu has Adicionar comprovante and, for a paid expense, Estornar; the footer shows Reembolsado, A reembolsar and Total.
    - Block 5: one item per alvará with its number and received amount; a reversed alvará shows the neutral badge and no Estornar; Estornar alvará calls `onAlvaraAction(id, 'reverse')`; the lines list êxito, reembolso, sucumbência, repasse and Em custódia.
    - Layouts: Adicionar opens "Nova despesa", "Registrar alvará" and "Novo lançamento" respectively, and Cancelar closes it.
  - **Acceptance:**
    - The stories of blocks 1 to 3 are not edited unless the owner answers G9 otherwise.
    - No story imports a block from another block's folder except through `@tc96/ui/blocks/...` public paths (stories may compose blocks; blocks may not).
  - **Evidence:**

    | Command | Expected reading |
    | --- | --- |
    | `cd apps/storybook && bunx vitest run --project=storybook src/blocks/application/record-group/finance` | all pass, zero axe violations |

- [ ] **T4 · Lint and typecheck of the touched stories [ENGINEERING]**
  - **Owner:** `tc96:storybook-write`
  - **Depends on:** T2, T3
  - **Evidence:**

    | Command | Expected reading |
    | --- | --- |
    | `bunx biome check apps/storybook/src/blocks/application/record-dialog apps/storybook/src/blocks/application/record-group` | exit 0 |
    | `bun run storybook:typecheck && bun run storybook:lint` | exit 0 |

### Verify (scoped)

```bash
bunx biome check apps/storybook/src/blocks/application/record-dialog apps/storybook/src/blocks/application/record-group
bun run typecheck && bun run storybook:typecheck
bun run check:ui-registry && bun run boundaries:check && bun run overrides:check && bun run vocabulary:check && bun run dates:check
cd apps/storybook && bunx vitest run --project=storybook src/blocks/application/record-dialog/finance
cd apps/storybook && bunx vitest run --project=storybook src/blocks/application/record-group/finance
```

The two vitest filters match one folder each; list the selection with `bunx vitest list --project=storybook <filter>` before each run, run one at a time, and check first that no Storybook or vitest process from another session is running. `src/blocks/application/record-dialog/finance` also selects the matters stories, which is intended (they must keep passing).

### Open gaps

Design G9 (blocks 1 to 3 stories) and G10 (state stories) decide the scope of T3 and T2.
