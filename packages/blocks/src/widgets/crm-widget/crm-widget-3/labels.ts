import type { CrmWidget3Labels } from './types'

export const defaultCrmWidget3Labels: Omit<
  CrmWidget3Labels,
  'errorDescription' | 'retry'
> = {
  empty: 'No deals',
  errorTitle: 'Could not load the deals',
  loading: 'Loading the deals',
  owner: 'Owner',
}
