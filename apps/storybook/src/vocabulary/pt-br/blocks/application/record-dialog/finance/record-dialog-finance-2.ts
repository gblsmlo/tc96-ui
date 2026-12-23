import {
  financeRecordDialogDisplayLabels,
  financeRecordDialogLabels,
} from '../shared/finance-labels.ts'
import { financeCaseExpenseRecordDialogSchemaPtBr } from '../shared/finance-case-expenses-schema-ui.ts'

const base = {
  displayLabels: financeRecordDialogDisplayLabels,
  labels: financeRecordDialogLabels,
}

export const recordDialogFinance2PtBr = {
  ...base,
  schema: financeCaseExpenseRecordDialogSchemaPtBr,
}
