import { defaultListLoadLabels } from '../shared/labels'
import type { List1Labels } from './types'

export const defaultList1Labels: List1Labels = {
  ...defaultListLoadLabels,
  errorTitle: 'Could not load the metrics',
  loading: 'Loading metrics',
  emptyDescription: 'Metrics appear here when there is data.',
  emptyTitle: 'No metrics yet',
  title: 'Metrics',
  trend: { down: 'Down', flat: 'No change', up: 'Up' },
}
