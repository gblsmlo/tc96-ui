import {
  financeRecordDialogDisplayLabels,
  financeRecordDialogLabels,
} from '../shared/record-dialog/finance-labels.ts'
import { financeTransferRecordDialogSchemaPtBr } from '../shared/record-dialog/finance-transfers-schema-ui.ts'

const base = {
  displayLabels: financeRecordDialogDisplayLabels,
  labels: financeRecordDialogLabels,
}

export const recordDialogFinance7PtBr = {
  ...base,
  schema: financeTransferRecordDialogSchemaPtBr,
  titleAncestor: 'Lançamentos',
}
