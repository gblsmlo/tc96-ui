import type { FinanceWidget14Labels } from './types'

export const defaultFinanceWidget14Labels: Omit<
  FinanceWidget14Labels,
  'errorDescription' | 'retry'
> = {
  empty: 'Nobody shares expenses yet',
  errorTitle: 'Could not load the settlement',
  even: 'Everyone is even',
  loading: 'Loading the settlement',
  paid: 'Paid {paid} of {share}',
  settle: 'Mark as settled',
  transfer: '{from} pays {to}',
}
