import type { ArgTypes } from '@storybook/react-vite'
import type {
  FinanceRecordDialogContext,
  FinanceRecordDialogProductCategory,
} from '@tc96/ui/blocks/application/record-dialog/finance'

export const financeRecordDialogCategories = [
  'lawtech',
  'fintech',
  'saas',
] as const satisfies readonly FinanceRecordDialogProductCategory[]

export const financeRecordDialogContexts = [
  'entries',
  'payments',
  'statementAdjustments',
  'caseExpenses',
  'alvaras',
  'clientMoney',
] as const satisfies readonly FinanceRecordDialogContext[]

export const financeRecordDialogContextsOf: Record<
  FinanceRecordDialogProductCategory,
  readonly FinanceRecordDialogContext[]
> = {
  fintech: ['payments', 'statementAdjustments'],
  lawtech: ['entries', 'caseExpenses', 'alvaras', 'clientMoney'],
  saas: ['entries', 'payments', 'statementAdjustments'],
}

export const financeRecordDialogKinds = [
  'income',
  'expense',
  'transfer',
  'received',
] as const

export type FinanceRecordDialogKindControl =
  (typeof financeRecordDialogKinds)[number]

export interface FinanceRecordDialogControls {
  category: FinanceRecordDialogProductCategory
  context: FinanceRecordDialogContext
  kind: FinanceRecordDialogKindControl
  labels: 'default' | 'pt-BR'
  mode: 'create' | 'edit'
}

export const financeRecordDialogControlArgs: FinanceRecordDialogControls = {
  category: 'lawtech',
  context: 'entries',
  kind: 'income',
  labels: 'pt-BR',
  mode: 'create',
}

export const financeRecordDialogControlArgTypes: Partial<
  ArgTypes<FinanceRecordDialogControls>
> = {
  category: {
    control: 'inline-radio',
    description:
      'Sets `category`: the product the dialog serves. It decides the fields and the contexts that exist; a context the category does not have shows the first one it has.',
    options: financeRecordDialogCategories,
  },
  context: {
    control: 'select',
    description:
      'Sets `context`: the record the dialog creates. `entries` and `clientMoney` read `kind`; `alvaras` only creates.',
    options: financeRecordDialogContexts,
  },
  kind: {
    control: 'inline-radio',
    description:
      'Sets `kind`: `income`, `expense` or `transfer` in `entries`, and `received` or `transfer` in `clientMoney` (any other value opens the transfer to the client).',
    options: financeRecordDialogKinds,
  },
  labels: {
    control: 'inline-radio',
    description:
      'Passes `financeRecordDialogLabelsPtBr`, or nothing so the dialog reads the English `defaultFinanceRecordDialogLabels`.',
    options: ['pt-BR', 'default'],
  },
  mode: {
    control: 'inline-radio',
    description:
      'Passes `values`, which turns the create dialog into the edit dialog; the `alvaras` context has no edit form.',
    options: ['create', 'edit'],
  },
}
