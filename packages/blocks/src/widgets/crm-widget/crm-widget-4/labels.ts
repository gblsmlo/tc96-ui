import type { CrmWidget4Labels } from './types'

export const defaultCrmWidget4Labels: CrmWidget4Labels = {
  list: 'Stages',
  count: (count) => `${count}`,
  empty: 'No stages',
  errorTitle: 'Could not load the pipeline',
  loading: 'Loading the pipeline',
  total: 'Pipeline total',
}
