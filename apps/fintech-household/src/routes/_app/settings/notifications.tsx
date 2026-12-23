import { createFileRoute } from '@tanstack/react-router'
import { PageNotificationSettings } from '../../../pages/page-notification-settings/page-notification-settings.tsx'

export const Route = createFileRoute('/_app/settings/notifications')({
  component: PageNotificationSettings,
  staticData: {
    parent: { href: '/settings', label: 'Configurações' },
    title: 'Avisos',
  },
})
