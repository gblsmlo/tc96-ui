import type { FinanceWidget13Labels } from './types'

export const defaultFinanceWidget13Labels: Omit<
  FinanceWidget13Labels,
  'errorDescription' | 'retry'
> = {
  errorTitle: 'Could not load the goal',
  fits: 'It fits in the {free} usually free in a month.',
  loading: 'Loading the goal',
  months: 'Months until then',
  over: 'It is {amount} above the {free} usually free in a month.',
  perMonth: 'a month, to be ready in {month}',
  save: 'Keep this plan',
  saved: '{saved} of {target} put aside',
}
