import {
  financeRecordDialogDisplayLabels,
  financeRecordDialogLabels,
} from '../shared/record-dialog/finance-labels.ts'
import { financeStatementAdjustmentRecordDialogSchemaPtBr } from '../shared/record-dialog/finance-statement-adjustments-schema-ui.ts'

const base = {
  displayLabels: financeRecordDialogDisplayLabels,
  labels: financeRecordDialogLabels,
}

export const recordDialogFinance6PtBr = {
  ...base,
  schema: financeStatementAdjustmentRecordDialogSchemaPtBr,
  titleAncestor: 'Extrato',
}
