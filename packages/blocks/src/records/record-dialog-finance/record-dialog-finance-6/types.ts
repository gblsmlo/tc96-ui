import type {
  RecordDialogDefinition,
  RecordDialogValue,
} from '@tc96/patterns/records/record-dialog/core'
import type { FinanceStatementAdjustmentRecordDialogSchema } from '../../shared/record-dialog/finance-statement-adjustments-schema-ui'
import type {
  FinanceRecordDialogAccount,
  FinanceRecordDialogBaseProps,
} from '../../shared/record-dialog/finance-types'

export type RecordDialogFinance6Props<
  S extends RecordDialogDefinition =
    FinanceStatementAdjustmentRecordDialogSchema,
> = FinanceRecordDialogBaseProps<S> & {
  /** Accounts with their type; a credit card is never offered, and the default account starts selected. */
  accounts: readonly FinanceRecordDialogAccount[]
}

export type RecordDialogFinance6Values<
  S extends RecordDialogDefinition =
    FinanceStatementAdjustmentRecordDialogSchema,
> = RecordDialogValue<S>
