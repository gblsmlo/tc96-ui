import {
  financeRecordDialogDisplayLabels,
  financeRecordDialogLabels,
} from '../shared/finance-labels.ts'
import { financeAlvaraRecordDialogSchemaPtBr } from '../shared/finance-alvaras-schema-ui.ts'

const base = {
  displayLabels: financeRecordDialogDisplayLabels,
  labels: financeRecordDialogLabels,
}

export const recordDialogFinance3PtBr = {
  ...base,
  schema: financeAlvaraRecordDialogSchemaPtBr,
}
