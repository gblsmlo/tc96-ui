import type {
  RecordDialogDefinition,
  RecordDialogValue,
} from '@tc96/patterns/record-dialog/core'
import type { FinanceClientMoneyRecordDialogSchema } from '../../shared/finance-client-money-schema-ui'
import type {
  FinanceRecordDialogAccount,
  FinanceRecordDialogBaseProps,
  FinanceRecordDialogClientMoneyKind,
} from '../../shared/finance-types'

export type RecordDialogFinance4Props<
  S extends RecordDialogDefinition = FinanceClientMoneyRecordDialogSchema,
> = FinanceRecordDialogBaseProps<S> & {
  /** Accounts with their type; a credit card is never offered, and the default account starts selected. */
  accounts: readonly FinanceRecordDialogAccount[]
  /** The movement the dialog records: money received from the client (Recebido em, no later than `today`) or a transfer to the client (Repasse em); it picks the schema. */
  kind: FinanceRecordDialogClientMoneyKind
}

export type RecordDialogFinance4Values<
  S extends RecordDialogDefinition = FinanceClientMoneyRecordDialogSchema,
> = RecordDialogValue<S>
