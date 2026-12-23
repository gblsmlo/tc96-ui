import { CheckIcon } from '@phosphor-icons/react'
import { Badge, Button, List, Text } from '@tc96/ui/web'
import { formatInstant } from '../../domain/format.ts'
import type { Day, Notification } from '../../domain/types.ts'
import { byDay } from './days.ts'

interface NotificationDaysProps {
  notifications: readonly Notification[]
  onMarkRead: (notification: Notification) => void
  onOpen: (notification: Notification) => void
  today: Day
  workspaceName: (workspaceId: string) => string | undefined
}

export function NotificationDays({
  notifications,
  onMarkRead,
  onOpen,
  today,
  workspaceName,
}: Readonly<NotificationDaysProps>) {
  return (
    <div className="flex flex-col gap-6">
      {byDay(notifications, today).map(({ day, heading, items }) => (
        <section
          aria-labelledby={`day-${day}`}
          className="flex flex-col gap-2"
          key={day}
        >
          <Text
            foreground="muted"
            render={<h2 id={`day-${day}`} />}
            size="sm"
            weight="medium"
          >
            {heading}
          </Text>
          <ul className="flex flex-col gap-2">
            {items.map((notification) => {
              const { createdAt, description, id, read, title, workspaceId } =
                notification
              return (
                <li key={id}>
                  <List
                    actions={
                      <>
                        {read ? null : (
                          <Button
                            aria-label={`Marcar como lida: ${title}`}
                            onClick={() => onMarkRead(notification)}
                            size="icon-sm"
                            title="Marcar como lida"
                            variant="ghost"
                          >
                            <CheckIcon aria-hidden="true" />
                          </Button>
                        )}
                        <Button
                          aria-label={`Abrir: ${title}`}
                          onClick={() => onOpen(notification)}
                          size="sm"
                          variant="outline"
                        >
                          Abrir
                        </Button>
                      </>
                    }
                    // A notification is read whole here, so nothing is clamped.
                    className="**:data-[slot=list-description]:line-clamp-none **:data-[slot=list-title]:whitespace-normal"
                    description={
                      <>
                        {description}
                        <span className="flex flex-wrap items-center gap-x-2">
                          {workspaceName(workspaceId)} ·{' '}
                          {formatInstant(createdAt, today)}
                          {read ? null : <Badge variant="info">Não lida</Badge>}
                        </span>
                      </>
                    }
                    title={title}
                  />
                </li>
              )
            })}
          </ul>
        </section>
      ))}
    </div>
  )
}
