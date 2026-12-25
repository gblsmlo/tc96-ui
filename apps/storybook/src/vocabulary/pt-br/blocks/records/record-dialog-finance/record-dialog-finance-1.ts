import {
  financeRecordDialogDisplayLabels,
  financeRecordDialogLabels,
} from '../shared/record-dialog/finance-labels.ts'
import { financeEntryRecordDialogSchemasPtBr } from '../shared/record-dialog/finance-entries-schema-ui.ts'

const base = {
  displayLabels: financeRecordDialogDisplayLabels,
  labels: financeRecordDialogLabels,
}

/** The props of a dialog that creates an entry of `category` and `type`. */
export const recordDialogFinance1PtBr = <
  C extends keyof typeof financeEntryRecordDialogSchemasPtBr,
  T extends keyof (typeof financeEntryRecordDialogSchemasPtBr)[C],
>(
  category: C,
  type: T,
) => ({
  ...base,
  schema: financeEntryRecordDialogSchemasPtBr[category][type],
  titleAncestor: 'Lançamentos',
})
