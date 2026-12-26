import {
  financeRecordDialogDisplayLabels,
  financeRecordDialogLabels,
} from '../../../data/finance/fixtures/finance-labels-texts.ts'
import { financeAlvaraRecordDialogSchemaPtBr } from '../../shared/record-dialog/finance-alvaras-schema-ui-texts.ts'

const base = {
  displayLabels: financeRecordDialogDisplayLabels,
  labels: financeRecordDialogLabels,
}

export const recordDialogFinance3PtBr = {
  ...base,
  schema: financeAlvaraRecordDialogSchemaPtBr,
}
