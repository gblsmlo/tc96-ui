import type { FinanceWidget12Labels } from './types'

export const defaultFinanceWidget12Labels: Omit<
  FinanceWidget12Labels,
  'errorDescription' | 'retry'
> = {
  empty: 'Nothing in this month yet',
  errorTitle: 'Could not load the month',
  loading: 'Loading the month',
}
