import type { CrmWidget4Labels } from './types'

export const defaultCrmWidget4Labels: Omit<
  CrmWidget4Labels,
  'errorDescription' | 'retry'
> = {
  count: (count) => `${count}`,
  empty: 'No stages',
  errorTitle: 'Could not load the pipeline',
  loading: 'Loading the pipeline',
  total: 'Pipeline total',
}
