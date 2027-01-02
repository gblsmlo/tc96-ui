import type {
  RecordDialogDefinition,
  RecordDialogValue,
} from '@tc96/patterns/records/record-dialog/core'
import type { FinanceTransferRecordDialogSchema } from '../../shared/record-dialog/finance-transfers-schema-ui'
import type {
  FinanceRecordDialogAccount,
  FinanceRecordDialogBaseProps,
  FinanceRecordDialogCategoryOption,
} from '../../shared/record-dialog/finance-types'

export type RecordDialogFinance7Props<
  S extends RecordDialogDefinition = FinanceTransferRecordDialogSchema,
> = FinanceRecordDialogBaseProps<S> & {
  /** Accounts with their type and, optionally, a logo: a credit card is never an origin, and the default account starts as the origin. */
  accounts: readonly FinanceRecordDialogAccount[]
  /** The Category choices, whatever their direction; a single one starts selected. */
  categories?: readonly FinanceRecordDialogCategoryOption[]
}

export type RecordDialogFinance7Values<
  S extends RecordDialogDefinition = FinanceTransferRecordDialogSchema,
> = RecordDialogValue<S>
