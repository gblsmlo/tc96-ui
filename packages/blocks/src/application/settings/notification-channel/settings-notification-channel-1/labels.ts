import { defaultSettingsLoadLabels } from '../../shared/labels'
import type { SettingsNotificationChannel1Labels } from './types'

export const defaultSettingsNotificationChannel1Labels: SettingsNotificationChannel1Labels =
  {
    ...defaultSettingsLoadLabels,
    errorTitle: 'Could not load the notifications',
    loading: 'Loading notifications',
    categories: 'Notification categories',
    cell: (event, channel) => `${event} by ${channel}`,
    description: 'Choose where to receive the notice of each event.',
    emptyDescription: 'Notification events appear here when they exist.',
    emptyTitle: 'No notification events',
    event: 'Event',
    title: 'Notification channels',
  }
