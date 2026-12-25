import type { FinanceWidget2Labels } from './types'

export const defaultFinanceWidget2Labels: Omit<
  FinanceWidget2Labels,
  'errorDescription' | 'retry'
> = {
  empty: 'No movements',
  errorTitle: 'Could not load the cash flow',
  expenses: 'Outflow',
  income: 'Inflow',
  loading: 'Loading the cash flow',
  net: 'Net',
}
