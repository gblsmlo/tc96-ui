import type {
  RecordDialogDefinition,
  RecordDialogValue,
} from '@tc96/patterns/records/record-dialog/core'
import type { FinanceClientMoneyRecordDialogSchema } from '../../shared/record-dialog/finance-client-money-schema-ui'
import type {
  FinanceRecordDialogAccount,
  FinanceRecordDialogBaseProps,
  FinanceRecordDialogClientMoneyKind,
} from '../../shared/record-dialog/finance-types'

export type RecordDialogFinance4Props<
  S extends RecordDialogDefinition = FinanceClientMoneyRecordDialogSchema,
> = FinanceRecordDialogBaseProps<S> & {
  /** Accounts with their type; a credit card is never offered, and the default account starts selected. */
  accounts: readonly FinanceRecordDialogAccount[]
  /** The movement the dialog records: money received from the client (Received on, no later than `today`) or a transfer to the client (Payout on); it picks the schema. */
  kind: FinanceRecordDialogClientMoneyKind
}

export type RecordDialogFinance4Values<
  S extends RecordDialogDefinition = FinanceClientMoneyRecordDialogSchema,
> = RecordDialogValue<S>
