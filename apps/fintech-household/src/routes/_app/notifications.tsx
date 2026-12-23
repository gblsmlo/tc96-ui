import { createFileRoute } from '@tanstack/react-router'
import { PageNotifications } from '../../pages/page-notifications/page-notifications.tsx'

export const Route = createFileRoute('/_app/notifications')({
  component: PageNotifications,
  staticData: { title: 'Notificações' },
})
