import type { FinanceWidget11Labels } from './types'

export const defaultFinanceWidget11Labels: Omit<
  FinanceWidget11Labels,
  'errorDescription' | 'retry'
> = {
  errorTitle: 'Could not load what is free',
  loading: 'Loading what is free',
  over: 'Passed by {amount}',
  pay: 'Pay',
  perDay: {
    one: '{amount} for today, the last day.',
    other: '{amount} a day, for {count} days.',
  },
}
