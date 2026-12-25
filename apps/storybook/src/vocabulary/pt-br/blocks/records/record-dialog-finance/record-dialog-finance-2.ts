import {
  financeRecordDialogDisplayLabels,
  financeRecordDialogLabels,
} from '../shared/record-dialog/finance-labels.ts'
import { financeCaseExpenseRecordDialogSchemaPtBr } from '../shared/record-dialog/finance-case-expenses-schema-ui.ts'

const base = {
  displayLabels: financeRecordDialogDisplayLabels,
  labels: financeRecordDialogLabels,
}

export const recordDialogFinance2PtBr = {
  ...base,
  schema: financeCaseExpenseRecordDialogSchemaPtBr,
}
