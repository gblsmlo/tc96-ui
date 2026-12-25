import { PaperclipIcon } from '@phosphor-icons/react'
import { Avatar, AvatarFallback, AvatarImage } from '@tc96/primitives/avatar'
import { Badge } from '@tc96/primitives/badge'
import { Button } from '@tc96/primitives/button'
import { ActivityGroup } from '@tc96/patterns/activity/composition/activity-group/activity-group'
import { ActivityItem } from '@tc96/patterns/activity/composition/activity-item/activity-item'
import { getInitials } from '@tc96/core/helpers/initials'
import { StateSurface } from '@tc96/patterns/state-surface/composition/state-surface/state-surface'
import { cn } from '@tc96/utils'
import { defaultRecordActivity1Labels } from './labels'
import { RecordActivity1Skeleton } from './record-activity-1-skeleton'
import type { RecordActivity1Props } from './types'

/**
 * The activity of a record: an avatar, the actor and action, the time, an optional status `Badge` and attachment chips per event. Composes `ActivityGroup` and `ActivityItem` of the `Activity` pattern, and `StateSurface` for the empty and error states. It never fetches and keeps no state; `pending`, then `error`, then an empty list take precedence.
 */
export function RecordActivity1({
  className,
  error = false,
  events,
  labels: labelsProp,
  onRetry,
  pending = false,
}: Readonly<RecordActivity1Props>) {
  const labels = { ...defaultRecordActivity1Labels, ...labelsProp }

  if (pending) {
    return (
      <RecordActivity1Skeleton
        className={className}
        label={labels.loading}
        title={labels.title}
      />
    )
  }

  return (
    <section aria-label={labels.title} className={cn('grid gap-4', className)}>
      <h3 className="font-medium text-base">{labels.title}</h3>
      {error ? (
        <StateSurface
          actions={
            onRetry ? (
              <Button onClick={onRetry} size="sm" variant="outline">
                {labels.retry}
              </Button>
            ) : undefined
          }
          description={labels.errorDescription}
          kind="error"
          title={labels.errorTitle}
        />
      ) : events.length === 0 ? (
        <StateSurface
          description={labels.emptyDescription}
          kind="empty"
          title={labels.emptyTitle}
        />
      ) : (
        <ActivityGroup>
          {events.map((event) => (
            <ActivityItem
              kind="action"
              key={event.id}
              leading={
                <Avatar>
                  {event.avatarSrc ? (
                    <AvatarImage alt="" src={event.avatarSrc} />
                  ) : null}
                  <AvatarFallback>{getInitials(event.actor)}</AvatarFallback>
                </Avatar>
              }
            >
              <div className="grid gap-2 pt-1" data-event={event.id}>
                <div className="flex flex-wrap items-center gap-x-1.5 gap-y-1 text-sm">
                  <span className="font-medium">{event.actor}</span>
                  <span className="text-muted-foreground">{event.action}</span>
                  {event.status ? (
                    <Badge variant={event.status.tone ?? 'secondary'}>
                      {event.status.label}
                    </Badge>
                  ) : null}
                </div>
                <p className="text-muted-foreground text-xs">{event.time}</p>
                {event.attachments?.length ? (
                  <ul
                    aria-label={labels.attachments}
                    className="m-0 flex list-none flex-wrap gap-1.5 p-0"
                  >
                    {event.attachments.map((attachment) => (
                      <li key={attachment.id}>
                        <Badge variant="outline">
                          <PaperclipIcon aria-hidden="true" />
                          {attachment.label}
                        </Badge>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>
            </ActivityItem>
          ))}
        </ActivityGroup>
      )}
    </section>
  )
}
