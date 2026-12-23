import { defaultCardLoadLabels } from '../shared/labels'
import type { Card8Labels } from './types'

export const defaultCard8Labels: Card8Labels = {
  ...defaultCardLoadLabels,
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
