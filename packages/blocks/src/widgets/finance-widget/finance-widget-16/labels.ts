import type { FinanceWidget16Labels } from './types'

export const defaultFinanceWidget16Labels: Omit<
  FinanceWidget16Labels,
  'errorDescription' | 'retry'
> = {
  category: 'Category',
  empty: 'Everything is sorted',
  errorTitle: 'Could not load the expenses',
  loading: 'Loading the expenses',
  mine: 'It is mine',
  next: { one: '{count} more after this', other: '{count} more after this' },
  shared: 'It is shared',
}
