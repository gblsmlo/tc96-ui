import {
  financeRecordDialogDisplayLabels,
  financeRecordDialogLabels,
} from '../../../data/finance/fixtures/finance-labels-texts.ts'
import { financeStatementAdjustmentRecordDialogSchemaPtBr } from '../../shared/record-dialog/finance-statement-adjustments-schema-ui-texts.ts'

const base = {
  displayLabels: financeRecordDialogDisplayLabels,
  labels: financeRecordDialogLabels,
}

export const recordDialogFinance6PtBr = {
  ...base,
  schema: financeStatementAdjustmentRecordDialogSchemaPtBr,
  titleAncestor: 'Extrato',
}
