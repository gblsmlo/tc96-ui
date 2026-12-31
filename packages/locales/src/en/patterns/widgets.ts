import type { PatternTexts } from '@tc96/patterns/locale/types'

export const widgets: PatternTexts['widgets'] = {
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
