import { defaultWidgetLoadLabels } from '../../shared/labels'
import type { RevenueWidget1Labels } from './types'

export const defaultRevenueWidget1Labels: RevenueWidget1Labels = {
  ...defaultWidgetLoadLabels,
  errorTitle: 'Could not load the ranking',
  loading: 'Loading ranking',
  emptyDescription:
    'The ranking appears here when there are sales in the period.',
  emptyTitle: 'No results in the period',
  range: 'Period',
  ranges: {
    '7d': 'Last 7 days',
    '12m': 'Last 12 months',
    '30d': 'Last 30 days',
  },
  rank: (position) => `Position ${position}`,
  title: 'Sales ranking',
}
