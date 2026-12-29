import type { FinanceWidget19Labels } from './types'

export const defaultFinanceWidget19Labels: Omit<
  FinanceWidget19Labels,
  'errorDescription' | 'retry'
> = {
  categories: 'Categories',
  empty: 'No bills in this month',
  errorTitle: 'Could not load the bills',
  loading: 'Loading the bills',
  nextMonth: 'Next month',
  previousMonth: 'Previous month',
  total: 'Total',
}
