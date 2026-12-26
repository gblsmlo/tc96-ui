import type { FinanceWidget1Labels } from './types'

export const defaultFinanceWidget1Labels: Omit<
  FinanceWidget1Labels,
  'errorDescription' | 'retry'
> = {
  empty: 'No categories',
  errorTitle: 'Could not load the budget',
  left: '{amount} left of {limit}',
  loading: 'Loading the budget',
  over: '{amount} over {limit}',
  totalLeft: 'left of {limit}',
  totalOver: 'over {limit}',
}
