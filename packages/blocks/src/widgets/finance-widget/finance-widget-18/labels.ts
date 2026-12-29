import type { FinanceWidget18Labels } from './types'

export const defaultFinanceWidget18Labels: Omit<
  FinanceWidget18Labels,
  'errorDescription' | 'retry'
> = {
  days: 'Days of the month',
  empty: 'No movements in this month',
  errorTitle: 'Could not load the days',
  loading: 'Loading the days',
  net: 'Net',
  nextMonth: 'Next month',
  previousMonth: 'Previous month',
}
