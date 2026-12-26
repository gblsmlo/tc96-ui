import {
  BellRingingIcon,
  DeviceMobileIcon,
  EnvelopeSimpleIcon,
} from '@phosphor-icons/react'
import type { SettingsNotificationChannel2Channel } from '@tc96/blocks/settings/settings-notification-channel/settings-notification-channel-2'

export const settingsNotificationChannel2Channels: SettingsNotificationChannel2Channel[] =
  [
    { icon: EnvelopeSimpleIcon, id: 'email', name: 'E-mail' },
    { icon: BellRingingIcon, id: 'push', name: 'Push' },
    { icon: DeviceMobileIcon, id: 'app', name: 'No app' },
  ]
