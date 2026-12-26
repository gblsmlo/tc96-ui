import type { FinanceWidget9Labels } from './types'

export const defaultFinanceWidget9Labels: Omit<
  FinanceWidget9Labels,
  'errorDescription' | 'retry'
> = {
  errorTitle: 'Could not load the data',
  loading: 'Loading',
}
