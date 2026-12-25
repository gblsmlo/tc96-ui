import { defaultWidgetLoadLabels } from '../../shared/labels'
import type { ProductivityWidget6Labels } from './types'

export const defaultProductivityWidget6Labels: ProductivityWidget6Labels = {
  ...defaultWidgetLoadLabels,
  emptyDescription: 'Upcoming meetings appear here.',
  emptyTitle: 'No meetings scheduled',
  errorTitle: 'Could not load the meetings',
  heading: 'Meeting',
  join: 'Join meeting',
  joinTo: (title) => `Join meeting ${title}`,
  loading: 'Loading meetings',
  more: (title) => `More actions for ${title}`,
  people: 'Participants',
  title: 'Upcoming meetings',
}
