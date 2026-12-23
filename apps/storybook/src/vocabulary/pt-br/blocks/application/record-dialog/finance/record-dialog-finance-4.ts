import {
  financeRecordDialogDisplayLabels,
  financeRecordDialogLabels,
} from '../shared/finance-labels.ts'
import { financeClientMoneyRecordDialogSchemasPtBr } from '../shared/finance-client-money-schema-ui.ts'

const base = {
  displayLabels: financeRecordDialogDisplayLabels,
  labels: financeRecordDialogLabels,
}

export const recordDialogFinance4PtBr = <
  K extends keyof typeof financeClientMoneyRecordDialogSchemasPtBr,
>(
  kind: K,
) => ({
  ...base,
  schema: financeClientMoneyRecordDialogSchemasPtBr[kind],
  titleAncestor: 'Dinheiro do cliente',
})
