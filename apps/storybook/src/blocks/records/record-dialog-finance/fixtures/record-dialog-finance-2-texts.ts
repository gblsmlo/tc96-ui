import {
  financeRecordDialogDisplayLabels,
  financeRecordDialogLabels,
} from '../../../data/finance/fixtures/finance-labels-texts.ts'
import { financeCaseExpenseRecordDialogSchemaPtBr } from '../../shared/record-dialog/finance-case-expenses-schema-ui-texts.ts'

const base = {
  displayLabels: financeRecordDialogDisplayLabels,
  labels: financeRecordDialogLabels,
}

export const recordDialogFinance2PtBr = {
  ...base,
  schema: financeCaseExpenseRecordDialogSchemaPtBr,
}
