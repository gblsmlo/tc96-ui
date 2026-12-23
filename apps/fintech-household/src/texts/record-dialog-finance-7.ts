import {
  financeRecordDialogDisplayLabels,
  financeRecordDialogLabels,
} from './finance-labels.ts'
import { financeTransferRecordDialogSchemaPtBr } from './finance-transfers-schema-ui.ts'

const base = {
  displayLabels: financeRecordDialogDisplayLabels,
  labels: financeRecordDialogLabels,
}

export const recordDialogFinance7PtBr = {
  ...base,
  schema: financeTransferRecordDialogSchemaPtBr,
  titleAncestor: 'Lançamentos',
}
