import { defaultWidgetLoadLabels } from '../../shared/labels'
import type { KpiWidget1Labels } from './types'

export const defaultKpiWidget1Labels: KpiWidget1Labels = {
  ...defaultWidgetLoadLabels,
  errorTitle: 'Could not load the metrics',
  loading: 'Loading metrics',
  emptyDescription: 'Metrics appear here when there is data.',
  emptyTitle: 'No metrics yet',
  title: 'Metrics',
  trend: { down: 'Down', flat: 'No change', up: 'Up' },
}
