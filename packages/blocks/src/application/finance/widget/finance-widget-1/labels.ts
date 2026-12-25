import type { FinanceWidget1Labels } from './types'

export const defaultFinanceWidget1Labels: Omit<
  FinanceWidget1Labels,
  'errorDescription' | 'retry'
> = {
  empty: 'No categories',
  errorTitle: 'Could not load the budget',
  limit: 'Limit',
  loading: 'Loading the budget',
  spent: 'Spent',
}
