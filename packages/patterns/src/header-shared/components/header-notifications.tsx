'use client'

import { BellIcon } from '@phosphor-icons/react'
import { Badge } from '@tc96/primitives/badge'
import { Button } from '@tc96/primitives/button'
import {
  Popover,
  PopoverPopup,
  PopoverTitle,
  PopoverTrigger,
} from '@tc96/primitives/popover'
import { Text } from '@tc96/primitives/text'
import { cn } from '@tc96/utils'
import { type ReactElement, useState } from 'react'
import type { HeaderLabels, HeaderNotification } from '../core'

interface HeaderNotificationsProps {
  labels: HeaderLabels
  notifications: HeaderNotification[]
  onMarkAllRead?: () => void
  onNotificationSelect?: (notificationId: string) => void
  onOpenChange?: (open: boolean) => void
}

export function HeaderNotifications({
  labels,
  notifications,
  onMarkAllRead,
  onNotificationSelect,
  onOpenChange,
}: Readonly<HeaderNotificationsProps>): ReactElement {
  const [open, setOpen] = useState(false)
  const changeOpen = (next: boolean) => {
    setOpen(next)
    onOpenChange?.(next)
  }
  const unread = notifications.filter(
    (notification) => notification.unread,
  ).length

  return (
    <Popover onOpenChange={changeOpen} open={open}>
      <PopoverTrigger
        render={
          <Button
            aria-label={labels.notificationsTrigger(unread)}
            className="relative"
            size="icon-sm"
            variant="ghost"
          />
        }
      >
        <BellIcon aria-hidden="true" />
        {unread ? (
          <Badge aria-hidden className="absolute -end-1 -top-1">
            {unread}
          </Badge>
        ) : null}
      </PopoverTrigger>
      <PopoverPopup align="end" className="w-80">
        <div className="flex items-center justify-between gap-2">
          <PopoverTitle>{labels.notifications}</PopoverTitle>
          {onMarkAllRead && unread ? (
            <Button onClick={onMarkAllRead} size="sm" variant="ghost">
              {labels.markAllRead}
            </Button>
          ) : null}
        </div>
        {notifications.length ? (
          <ul className="-mx-2 mt-2 flex flex-col">
            {notifications.map((notification) => (
              <li key={notification.id}>
                <button
                  className="flex w-full gap-3 rounded-md px-2 py-2 text-start hover:bg-accent"
                  onClick={() => {
                    onNotificationSelect?.(notification.id)
                    changeOpen(false)
                  }}
                  type="button"
                >
                  <span
                    aria-hidden
                    className={cn(
                      'mt-1.5 size-2 shrink-0 rounded-full',
                      notification.unread ? 'bg-primary' : 'bg-transparent',
                    )}
                  />
                  <span className="flex min-w-0 flex-col gap-0.5">
                    <Text foreground="inherit" size="sm" weight="medium">
                      {notification.title}
                    </Text>
                    {notification.description ? (
                      <Text foreground="muted" size="sm">
                        {notification.description}
                      </Text>
                    ) : null}
                    <Text foreground="muted" size="xs">
                      {notification.time}
                      {notification.unread ? (
                        <span className="sr-only">, {labels.unread}</span>
                      ) : null}
                    </Text>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <Text className="mt-2" foreground="muted" render={<p />} size="sm">
            {labels.notificationsEmpty}
          </Text>
        )}
      </PopoverPopup>
    </Popover>
  )
}
