import {
  financeRecordDialogDisplayLabels,
  financeRecordDialogLabels,
} from '../../../data/finance/fixtures/finance-labels-texts.ts'
import { financeClientMoneyRecordDialogSchemasPtBr } from '../../shared/record-dialog/finance-client-money-schema-ui-texts.ts'

const base = {
  displayLabels: financeRecordDialogDisplayLabels,
  labels: financeRecordDialogLabels,
}

export const recordDialogFinance4PtBr = <
  K extends keyof typeof financeClientMoneyRecordDialogSchemasPtBr,
>(
  kind: K,
) => ({
  ...base,
  schema: financeClientMoneyRecordDialogSchemasPtBr[kind],
  titleAncestor: 'Dinheiro do cliente',
})
