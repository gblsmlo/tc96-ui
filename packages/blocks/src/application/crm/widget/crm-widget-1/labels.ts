import type { CrmWidget1Labels } from './types'

export const defaultCrmWidget1Labels: Omit<
  CrmWidget1Labels,
  'errorDescription' | 'retry'
> = {
  empty: 'No activities',
  errorTitle: 'Could not load the activity',
  loading: 'Loading the activity',
}
