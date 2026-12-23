import { defaultCardLoadLabels } from '../shared/labels'
import type { Card4Labels } from './types'

export const defaultCard4Labels: Card4Labels = {
  ...defaultCardLoadLabels,
  errorTitle: 'Could not load the meetings',
  loading: 'Loading meetings',
  attendees: (title) => `Participants of ${title}`,
  emptyDescription: 'Scheduled meetings appear here.',
  emptyTitle: 'No meetings today',
  join: 'Join',
  joinMeeting: (title) => `Join meeting ${title}`,
  title: 'Meeting schedule',
}
