import type {
  RecordDialogDefinition,
  RecordDialogValue,
} from '@tc96/patterns/record-dialog/core'
import type { FinanceEntryRecordDialogSchema } from '../shared/finance-entries-schema-ui'
import type {
  FinanceRecordDialogAccount,
  FinanceRecordDialogBaseProps,
  FinanceRecordDialogCategoryOption,
  FinanceRecordDialogEntryCategory,
  FinanceRecordDialogEntryType,
} from '../shared/finance-types'

export type RecordDialogFinance1Props<
  S extends RecordDialogDefinition = FinanceEntryRecordDialogSchema,
> = Omit<FinanceRecordDialogBaseProps<S>, 'validate'> & {
  /** Accounts with their type: a credit card is never offered where money comes in (a receita, the origin of a transfer), and the default account, never a card, starts selected. */
  accounts: readonly FinanceRecordDialogAccount[]
  /** Categories with their direction: a receita offers the income ones, a despesa the expense ones, and a single match starts selected. */
  categories: readonly FinanceRecordDialogCategoryOption[]
  /** The product: `lawtech` adds Contrato, Tipo de honorário, Caso ou processo and Centro de custo; with `type` it picks the schema. */
  category: FinanceRecordDialogEntryCategory
  /** The entry the dialog creates: a receita, a despesa or a transferência between two accounts. */
  type: FinanceRecordDialogEntryType
}

export type RecordDialogFinance1Values<
  S extends RecordDialogDefinition = FinanceEntryRecordDialogSchema,
> = RecordDialogValue<S>
