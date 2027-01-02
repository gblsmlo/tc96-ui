import type {
  RecordDialogDefinition,
  RecordDialogValue,
} from '@tc96/patterns/records/record-dialog/core'
import type { FinanceEntryRecordDialogSchema } from '../../shared/record-dialog/finance-entries-schema-ui'
import type {
  FinanceRecordDialogAccount,
  FinanceRecordDialogBaseProps,
  FinanceRecordDialogCategoryOption,
  FinanceRecordDialogEntryCategory,
  FinanceRecordDialogEntryType,
} from '../../shared/record-dialog/finance-types'

export type RecordDialogFinance1Props<
  S extends RecordDialogDefinition = FinanceEntryRecordDialogSchema,
> = FinanceRecordDialogBaseProps<S> & {
  /** Accounts with their type: a credit card is never offered where money comes in (an income), and the default account, never a card, starts selected. */
  accounts: readonly FinanceRecordDialogAccount[]
  /** Categories with their direction: an income offers the income ones, an expense the expense ones, and a single match starts selected. */
  categories: readonly FinanceRecordDialogCategoryOption[]
  /** The product: `lawtech` adds Contract, Fee type, Case or lawsuit and Centro de custo; with `type` it picks the schema. */
  category: FinanceRecordDialogEntryCategory
  /** The entry the dialog creates: an income or an expense. */
  type: Exclude<FinanceRecordDialogEntryType, 'transfer'>
}

export type RecordDialogFinance1Values<
  S extends RecordDialogDefinition = FinanceEntryRecordDialogSchema,
> = RecordDialogValue<S>
