'use client'

import type { ReactElement } from 'react'
import { HeaderNotifications } from '../../../header-shared/components/header-notifications'
import type { ShellNotification } from '../../core'
import { useAppShellContext } from '../../store/app-shell-context'

export interface AppShellNotificationsProps {
  /** The notifications to list. */
  notifications: ShellNotification[]
  /**
   * Called by the mark-all-read action; without it the action is not rendered.
   */
  onMarkAllRead?: () => void
  /** Called with the id of the notification that was picked. */
  onNotificationSelect?: (notificationId: string) => void
}

/**
 * The notifications bell of the header: a popover with the list, an unread count and a mark-all-read action.
 */
export function AppShellNotifications({
  notifications,
  onMarkAllRead,
  onNotificationSelect,
}: Readonly<AppShellNotificationsProps>): ReactElement {
  const { labels } = useAppShellContext('AppShellNotifications')

  return (
    <HeaderNotifications
      labels={labels}
      notifications={notifications}
      onMarkAllRead={onMarkAllRead}
      onNotificationSelect={onNotificationSelect}
    />
  )
}
