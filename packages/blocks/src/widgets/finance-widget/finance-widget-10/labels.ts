import type { FinanceWidget10Labels } from './types'

export const defaultFinanceWidget10Labels: Omit<
  FinanceWidget10Labels,
  'errorDescription' | 'retry'
> = {
  errorTitle: 'Could not load the data',
  loading: 'Loading',
}
