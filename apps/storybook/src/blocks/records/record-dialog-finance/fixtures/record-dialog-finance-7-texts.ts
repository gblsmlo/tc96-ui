import {
  financeRecordDialogDisplayLabels,
  financeRecordDialogLabels,
} from '../../../data/finance/fixtures/finance-labels-texts.ts'
import { financeTransferRecordDialogSchemaPtBr } from '../../shared/record-dialog/finance-transfers-schema-ui-texts.ts'

const base = {
  displayLabels: financeRecordDialogDisplayLabels,
  labels: financeRecordDialogLabels,
}

export const recordDialogFinance7PtBr = {
  ...base,
  schema: financeTransferRecordDialogSchemaPtBr,
  titleAncestor: 'Lançamentos',
}
