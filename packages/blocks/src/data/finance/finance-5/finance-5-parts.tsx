import { defineCollectionParts } from '@tc96/patterns/collection/parts'
import {
  financeDefaultOptions,
  financeIcons,
} from '../shared/finance-appearance'
import { FinanceAmountField, FinanceTitleCell } from '../shared/finance-fields'
import { FinanceExportButton } from '../shared/finance-slots'
import type { FinancePartsOptions } from '../shared/types'
import { finance5Definition } from './finance-5-definition'

export const finance5Parts = defineCollectionParts<
  typeof finance5Definition,
  FinancePartsOptions
>(finance5Definition, {
  cells: {
    title: FinanceTitleCell,
    balance: (cell) => (
      <FinanceAmountField
        cell={cell}
        cents={cell.record.balanceCents}
        label={cell.labels.columns.balance}
      />
    ),
  },
  icons: financeIcons,
  slots: { toolbarEnd: FinanceExportButton },
  options: financeDefaultOptions,
})
