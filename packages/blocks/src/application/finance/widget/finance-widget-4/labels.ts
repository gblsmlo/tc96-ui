import type { FinanceWidget4Labels } from './types'

export const defaultFinanceWidget4Labels: Omit<
  FinanceWidget4Labels,
  'errorDescription' | 'retry'
> = {
  empty: 'No segments',
  errorTitle: 'Could not load the market share',
  loading: 'Loading the market share',
}
