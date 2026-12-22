'use client'

import type { ReactElement } from 'react'
import { HeaderNotifications } from '../../../header-shared/components/header-notifications'
import type { NavbarNotification } from '../../core'
import { useNavbarContext } from '../../store/navbar-context'

export interface NavbarNotificationsProps {
  /** The notifications to list. */
  notifications: NavbarNotification[]
  /**
   * Called by the mark-all-read action; without it the action is not rendered.
   */
  onMarkAllRead?: () => void
  /** Called with the id of the notification that was picked; the popover closes. */
  onNotificationSelect?: (notificationId: string) => void
  /** Called when the popover opens or closes. */
  onOpenChange?: (open: boolean) => void
}

/** The notifications bell: a popover with the list, an unread count and a mark-all-read action. */
export function NavbarNotifications({
  notifications,
  onMarkAllRead,
  onNotificationSelect,
  onOpenChange,
}: Readonly<NavbarNotificationsProps>): ReactElement {
  const { labels } = useNavbarContext('NavbarNotifications')

  return (
    <HeaderNotifications
      closeOnSelect
      labels={labels}
      notifications={notifications}
      onMarkAllRead={onMarkAllRead}
      onNotificationSelect={onNotificationSelect}
      onOpenChange={onOpenChange}
    />
  )
}
