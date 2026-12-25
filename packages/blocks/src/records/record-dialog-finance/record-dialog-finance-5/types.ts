import type {
  RecordDialogDefinition,
  RecordDialogValue,
} from '@tc96/patterns/record-dialog/core'
import type { FinancePaymentRecordDialogSchema } from '../../shared/record-dialog/finance-payments-schema-ui'
import type {
  FinanceRecordDialogBaseProps,
  FinanceRecordDialogPaymentCategory,
} from '../../shared/record-dialog/finance-types'

export type RecordDialogFinance5Props<
  S extends RecordDialogDefinition = FinancePaymentRecordDialogSchema,
> = Omit<FinanceRecordDialogBaseProps<S>, 'labels'> & {
  /** The product: `fintech` types the client's name, `saas` picks the client from `options.clientId`; it picks the schema. */
  category: FinanceRecordDialogPaymentCategory
}

export type RecordDialogFinance5Values<
  S extends RecordDialogDefinition = FinancePaymentRecordDialogSchema,
> = RecordDialogValue<S>
