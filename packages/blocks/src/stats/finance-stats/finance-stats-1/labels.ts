import type { FinanceStats1Labels } from './types'

export const defaultFinanceStats1Labels: FinanceStats1Labels = {
  cash: 'Cash balance',
  cashChange: 'this month',
  dueToday: 'today',
  empty: 'No financial data yet',
  errorDescription: 'Check your connection and try again.',
  errorTitle: 'Could not load the financial summary',
  expenses: 'Out',
  income: 'In',
  loading: 'Loading the financial summary',
  overdue: 'overdue',
  payables: (days) => (days === 1 ? 'To pay today' : `To pay in ${days} days`),
  receivables: 'To receive',
  result: 'Result of the month',
  retry: 'Try again',
  title: 'Financial summary',
  trend: { down: 'Down', flat: 'No change', up: 'Up' },
}
