import { propertyLabels } from '@tc96/primitives/lib/vocabulary'
import type { FinanceDashboard2Labels } from './types'

export const defaultFinanceDashboard2Labels: FinanceDashboard2Labels = {
  categoriesEmpty: 'No expenses in this period.',
  categoriesLabel: 'Expenses of the period by category',
  categoriesSummary: (items) =>
    items
      .map(
        (item) =>
          `${item.name}: ${item.current}, ${item.previous} in the period before`,
      )
      .join('; '),
  categoriesTitle: 'Expenses by category',
  categoryTooltip: (name, current, previous) =>
    `${name}: ${current} (${previous} in the period before)`,
  changeTone: {
    better: 'Better than the period before',
    same: 'Same as the period before',
    worse: 'Worse than the period before',
  },
  columnCategory: propertyLabels.category,
  columnChange: 'Change',
  columnCurrent: 'This period',
  columnPrevious: 'Period before',
  description:
    'Income, expenses and what was saved, against the period before.',
  emptyDescription:
    'The report appears here as soon as there is income or an expense.',
  emptyTitle: 'Nothing in this period',
  errorDescription: 'Try again in a moment.',
  errorTitle: 'Could not load the report',
  expenseMeta: (category, date) => `${category} · ${date}`,
  expensesEmpty: 'No expenses in this period.',
  expensesSeries: 'Expenses',
  expensesTitle: 'Largest expenses',
  export: 'Export',
  incomeSeries: 'Income',
  loading: 'Loading the report',
  monthsEmpty: 'No income or expenses in this period.',
  monthsLabel: 'Income and expenses by month, with what was left of each one',
  monthsSummary: (items) =>
    items
      .map(
        (item) =>
          `${item.month}: income ${item.income}, expenses ${item.expenses}, left ${item.saved}`,
      )
      .join('; '),
  monthsTitle: 'Income × expenses by month',
  noComparison: 'Nothing to compare with',
  noData: 'No data',
  openCategory: (name) => `Open the expenses of ${name}`,
  openExpense: (title) => `Open the expense ${title}`,
  period: 'Period',
  retry: 'Try again',
  savedSeries: 'Left',
  seriesLegend: 'Chart legend',
  title: 'Report',
  totals: {
    expenses: 'Expenses',
    income: 'Income',
    saved: 'Saved',
    savingsRate: 'Savings rate',
  },
  totalsTitle: 'Totals of the period',
  trend: { down: 'Down', flat: 'No change', up: 'Up' },
}
