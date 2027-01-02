import type {
  RecordDialogDefinition,
  RecordDialogValue,
} from '@tc96/patterns/records/record-dialog/core'
import type { FinanceCaseExpenseRecordDialogSchema } from '../../shared/record-dialog/finance-case-expenses-schema-ui'
import type {
  FinanceRecordDialogAccount,
  FinanceRecordDialogBaseProps,
  FinanceRecordDialogCategoryOption,
  FinanceRecordDialogOption,
} from '../../shared/record-dialog/finance-types'

export type RecordDialogFinance2Props<
  S extends RecordDialogDefinition = FinanceCaseExpenseRecordDialogSchema,
> = FinanceRecordDialogBaseProps<S> & {
  /** Accounts with their type; the default account, never a card, starts selected. */
  accounts: readonly FinanceRecordDialogAccount[]
  /** When false, Reimbursable by the client stays off and locked, with a hint to link a contract to the case. Defaults to true. */
  canReimburse?: boolean
  /** Categories with their direction; the income ones are left out. */
  categories: readonly FinanceRecordDialogCategoryOption[]
  /** The case or lawsuit the expense belongs to; its name is the ancestor of the title. */
  target: FinanceRecordDialogOption
}

export type RecordDialogFinance2Values<
  S extends RecordDialogDefinition = FinanceCaseExpenseRecordDialogSchema,
> = RecordDialogValue<S>
