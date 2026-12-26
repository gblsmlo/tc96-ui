import type { FinanceWidget8Labels } from './types'

export const defaultFinanceWidget8Labels: Omit<
  FinanceWidget8Labels,
  'errorDescription' | 'retry'
> = {
  errorTitle: 'Could not load the data',
  loading: 'Loading',
}
