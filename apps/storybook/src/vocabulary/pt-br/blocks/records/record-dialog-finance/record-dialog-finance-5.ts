import { financeRecordDialogDisplayLabels } from '../shared/record-dialog/finance-labels.ts'
import { financePaymentRecordDialogSchemasPtBr } from '../shared/record-dialog/finance-payments-schema-ui.ts'

const base = {
  displayLabels: financeRecordDialogDisplayLabels,
}

export const recordDialogFinance5PtBr = <
  C extends keyof typeof financePaymentRecordDialogSchemasPtBr,
>(
  category: C,
) => ({
  ...base,
  schema: financePaymentRecordDialogSchemasPtBr[category],
  titleAncestor: 'Pagamentos',
})
