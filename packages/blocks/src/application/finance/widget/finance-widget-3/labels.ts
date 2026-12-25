import type { FinanceWidget3Labels } from './types'

export const defaultFinanceWidget3Labels: Omit<
  FinanceWidget3Labels,
  'errorDescription' | 'retry'
> = {
  count: (count) => `${count}`,
  empty: 'No invoices',
  errorTitle: 'Could not load the invoices',
  loading: 'Loading the invoices',
  total: 'Total outstanding',
}
