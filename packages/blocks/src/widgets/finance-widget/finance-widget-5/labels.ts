import type { FinanceWidget5Labels } from './types'

export const defaultFinanceWidget5Labels: Omit<
  FinanceWidget5Labels,
  'errorDescription' | 'retry'
> = {
  errorTitle: 'Could not load the score',
  high: 'High risk',
  loading: 'Loading the score',
  low: 'Low risk',
}
