import {
  financeRecordDialogDisplayLabels,
  financeRecordDialogLabels,
} from '../shared/record-dialog/finance-labels.ts'
import { financeAlvaraRecordDialogSchemaPtBr } from '../shared/record-dialog/finance-alvaras-schema-ui.ts'

const base = {
  displayLabels: financeRecordDialogDisplayLabels,
  labels: financeRecordDialogLabels,
}

export const recordDialogFinance3PtBr = {
  ...base,
  schema: financeAlvaraRecordDialogSchemaPtBr,
}
