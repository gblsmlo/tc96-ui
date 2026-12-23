import {
  financeRecordDialogDisplayLabels,
  financeRecordDialogLabels,
} from '../shared/finance-labels.ts'
import { financeStatementAdjustmentRecordDialogSchemaPtBr } from '../shared/finance-statement-adjustments-schema-ui.ts'

const base = {
  displayLabels: financeRecordDialogDisplayLabels,
  labels: financeRecordDialogLabels,
}

export const recordDialogFinance6PtBr = {
  ...base,
  schema: financeStatementAdjustmentRecordDialogSchemaPtBr,
  titleAncestor: 'Extrato',
}
