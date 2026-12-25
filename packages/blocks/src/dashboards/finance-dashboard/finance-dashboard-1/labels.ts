import type { FinanceDashboard1Labels } from './types'

const joinAmounts = (items: { label: string; value: string }[]) =>
  items.map((item) => `${item.label}: ${item.value}`).join('; ')

export const defaultFinanceDashboard1Labels: FinanceDashboard1Labels = {
  account: 'Account',
  accountsEmpty: 'No active accounts.',
  accountsTitle: 'Actual balance by account',
  balancesTitle: 'Balances',
  cashFlowEmpty: 'No inflows or outflows in this period.',
  cashFlowLabel:
    'Inflows and outflows by month, with the forecast months dashed',
  cashFlowSummary: (items) =>
    items
      .map(
        (item) =>
          `${item.month}${item.forecast ? ' (forecast)' : ''}: inflows ${item.inflow}, outflows ${item.outflow}`,
      )
      .join('; '),
  cashFlowTitle: 'Inflows × outflows by month',
  cashFlowTooltip: (month, series, value, forecast) =>
    `${month}${forecast ? ' (forecast)' : ''} · ${series}: ${value}`,
  cashMarginHelp:
    'Inflows minus paid outflows, divided by the inflows, over the last 3 closed months to date.',
  cashMarginLabel: 'Cash margin',
  categoriesEmpty: {
    expense: 'No expenses in this period.',
    income: 'No revenue in this period.',
  },
  categoriesLabel: {
    expense: 'Expenses by category',
    income: 'Revenue by category',
  },
  categoriesSummary: joinAmounts,
  categoriesTitle: 'By category',
  categoryKind: 'Category type',
  categoryKinds: { expense: 'Expenses', income: 'Revenue' },
  categoryTooltip: (name, value, share) => `${name}: ${value} (${share})`,
  cellEntries: (row, month, value) => `Entries of ${row} in ${month}: ${value}`,
  clientMoneyEmpty: 'No client money in custody.',
  clientMoneyTitle: 'Client money',
  collectionDaysHelp:
    'Open receivables plus those received after the period, times the days in the period, divided by the receivables due in the period.',
  collectionDaysLabel: 'Collection period',
  columnBalance: 'Balance',
  columnClient: 'Client',
  columnLine: 'Row',
  days: (count, formatted) =>
    count === 1 ? `${formatted} day` : `${formatted} days`,
  delinquencyHelp:
    'Receivables due in the last 3 closed months that are still open, divided by all receivables due in those months.',
  delinquencyLabel: 'Default rate',
  description: 'Balances, indicators and the cash flow of the period.',
  dueSoonEmpty: 'Nothing is due in the next 7 days.',
  dueSoonTitle: 'Due in the next 7 days',
  emptyDescription: 'The numbers appear here as soon as there are entries.',
  emptyTitle: 'No entries in the period',
  entryMeta: (kind, date) => `${kind} · ${date}`,
  errorDescription: 'Check the account and the period (24 months at most).',
  errorTitle: 'Could not load the analytics',
  export: 'Export',
  forecastSeries: 'Forecast',
  gridEmpty: 'No months in this period.',
  gridScroll: 'Cash flow months',
  gridTitle: 'Cash flow',
  indicatorsTitle: 'Indicators',
  inflowSeries: 'Inflows',
  loading: 'Loading the financial analytics',
  monthColumns: {
    current: 'Current month',
    forecast: 'Forecast',
    realized: 'Actual',
  },
  firstPage: 'First page',
  lastPage: 'Last page',
  nextPage: 'Next page',
  noData: 'No data',
  outflowSeries: 'Outflows',
  pagination: 'Client money pagination',
  period: 'Period',
  previousPage: 'Previous page',
  projectedBalance: (date) => `Forecast balance on ${date}`,
  projectedHelp:
    'Current balance plus the open inflows minus the open outflows due up to the date.',
  realizedBalance: 'Actual balance today',
  realizedHelp:
    'Opening balance of the accounts plus everything paid and received to date.',
  receivablesLabel: 'Amounts receivable, overdue and received in the period',
  receivablesStates: {
    open: 'Receivable',
    overdue: 'Overdue',
    received: 'Received',
  },
  receivablesSummary: joinAmounts,
  receivablesTitle: 'Receivable, overdue and received',
  receivablesTotal: 'Total in the period',
  receivablesTooltip: (label, value) => `${label}: ${value}`,
  resultLabel: 'Result',
  retry: 'Try again',
  runwayHelp:
    'Current balance divided by the monthly average of paid outflows over the last 3 closed months.',
  runwayLabel: 'Cash runway',
  seriesLegend: 'Chart legend',
  title: 'Financial analytics',
}
