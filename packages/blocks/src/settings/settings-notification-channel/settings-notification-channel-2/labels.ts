import { defaultSettingsLoadLabels } from '../../shared/labels'
import type { SettingsNotificationChannel2Labels } from './types'

export const defaultSettingsNotificationChannel2Labels: SettingsNotificationChannel2Labels =
  {
    ...defaultSettingsLoadLabels,
    errorTitle: 'Could not load the notifications',
    loading: 'Loading notifications',
    channel: (event, channel) => `${event} by ${channel}`,
    description: 'Choose where to receive the notice of each event.',
    emptyDescription: 'Notification events appear here when they exist.',
    emptyTitle: 'No notification events',
    channels: (event) => `Channels of ${event}`,
    title: 'Notification channels',
  }
