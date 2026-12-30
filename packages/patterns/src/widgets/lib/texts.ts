import type { TrendIndicatorLabels } from '../shared/trend-indicator'
import type { WidgetLoadLabels } from '../shared/widget'

export interface WidgetTexts {
  activities: string
  filterActivities: string
  load: Required<WidgetLoadLabels>
  noActivities: string
  people: string
  period: string
  trend: TrendIndicatorLabels
  viewAll: (hidden: number) => string
  viewLess: string
}

export const defaultWidgetTexts: WidgetTexts = {
  activities: 'Activities',
  filterActivities: 'Filter',
  load: {
    errorDescription: 'Check your connection and try again.',
    errorTitle: 'Could not load the data',
    loading: 'Loading',
    retry: 'Try again',
  },
  noActivities: 'No activities',
  people: 'People',
  period: 'Period',
  trend: { down: 'Down', flat: 'No change', up: 'Up' },
  viewAll: (hidden) => `View all (+${hidden})`,
  viewLess: 'View less',
}
