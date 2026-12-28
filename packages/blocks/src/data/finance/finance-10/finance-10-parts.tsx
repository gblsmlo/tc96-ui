import { defineCollectionParts } from '@tc96/patterns/collection/parts'
import {
  financeDefaultOptions,
  financeIcons,
} from '../shared/finance-appearance'
import { FinanceAmountField } from '../shared/finance-fields'
import { budgetWarnFrom } from './budget-values'
import {
  BudgetLeftCell,
  BudgetPlannedCell,
  BudgetTitleCell,
  BudgetUsedCell,
} from './finance-10-cells'
import { finance10Definition } from './finance-10-definition'
import { BudgetMonthStrip } from './finance-10-month'
import { BudgetCopyButton, BudgetSaveBar } from './finance-10-slots'
import type { Finance10PartsOptions } from './types'

export const finance10Parts = defineCollectionParts<
  typeof finance10Definition,
  Finance10PartsOptions
>(finance10Definition, {
  cells: {
    title: BudgetTitleCell,
    planned: BudgetPlannedCell,
    spent: (cell) => (
      <FinanceAmountField
        cell={cell}
        cents={cell.record.spentCents}
        label={cell.labels.columns.spent}
      />
    ),
    left: BudgetLeftCell,
    used: BudgetUsedCell,
  },
  icons: financeIcons,
  slots: {
    beforeRecords: BudgetMonthStrip,
    footer: BudgetSaveBar,
    toolbarEnd: BudgetCopyButton,
  },
  options: {
    ...financeDefaultOptions,
    saving: false,
    warnFrom: budgetWarnFrom,
  },
})
