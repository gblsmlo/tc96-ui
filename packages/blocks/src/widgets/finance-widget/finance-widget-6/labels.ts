import type { FinanceWidget6Labels } from './types'

export const defaultFinanceWidget6Labels: Omit<
  FinanceWidget6Labels,
  'errorDescription' | 'retry'
> = {
  empty: 'No transactions',
  errorTitle: 'Could not load the transactions',
  loading: 'Loading the transactions',
}
