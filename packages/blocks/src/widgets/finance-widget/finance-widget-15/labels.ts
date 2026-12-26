import type { FinanceWidget15Labels } from './types'

export const defaultFinanceWidget15Labels: Omit<
  FinanceWidget15Labels,
  'errorDescription' | 'retry'
> = {
  approve: 'Approve',
  asked: '{name} asked for {amount}',
  decline: 'Not now',
  empty: 'Nobody has an allowance yet',
  errorTitle: 'Could not load the allowances',
  loading: 'Loading the allowances',
  of: 'of {total}',
}
