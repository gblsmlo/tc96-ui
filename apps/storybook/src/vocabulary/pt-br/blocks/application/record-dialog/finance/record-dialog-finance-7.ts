import {
  financeRecordDialogDisplayLabels,
  financeRecordDialogLabels,
} from '../shared/finance-labels.ts'
import { financeTransferRecordDialogSchemaPtBr } from '../shared/finance-transfers-schema-ui.ts'

const base = {
  displayLabels: financeRecordDialogDisplayLabels,
  labels: financeRecordDialogLabels,
}

export const recordDialogFinance7PtBr = {
  ...base,
  schema: financeTransferRecordDialogSchemaPtBr,
  titleAncestor: 'Lançamentos',
}
