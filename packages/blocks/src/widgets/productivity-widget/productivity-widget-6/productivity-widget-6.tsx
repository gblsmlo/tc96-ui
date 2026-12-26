import { VideoCameraIcon } from '@phosphor-icons/react'
import { Badge } from '@tc96/primitives/badge'
import { Button } from '@tc96/primitives/button'
import { CardFooter } from '@tc96/primitives/card'
import { StateSurface } from '@tc96/patterns/state-surface/composition/state-surface/state-surface'
import { Widget } from '@tc96/patterns/widgets/shared/widget'
import { Separator } from '@tc96/primitives/separator'
import { useId } from 'react'
import { CardBadge } from '../../shared/card-badge'
import { PeopleAvatars } from '../../shared/people-avatars'
import { widgetLoadState } from '../../shared/load-state'
import { ProductivityWidget6Skeleton } from './productivity-widget-6-skeleton'
import { defaultProductivityWidget6Labels } from './labels'
import type {
  ProductivityWidget6Labels,
  ProductivityWidget6Meeting,
  ProductivityWidget6Props,
} from './types'

interface MeetingCardProps {
  actions: ProductivityWidget6Props['actions']
  labels: ProductivityWidget6Labels
  meeting: ProductivityWidget6Meeting
  onActionSelect?: ProductivityWidget6Props['onActionSelect']
  onJoin?: ProductivityWidget6Props['onJoin']
}

function MeetingCard({
  actions,
  labels,
  meeting,
  onActionSelect,
  onJoin,
}: Readonly<MeetingCardProps>) {
  const titleId = useId()

  return (
    <Widget
      actions={actions}
      actionsLabel={labels.more(meeting.title)}
      aria-labelledby={titleId}
      data-meeting={meeting.id}
      density="medium"
      onActionSelect={
        onActionSelect
          ? (actionId) => onActionSelect(meeting.id, actionId)
          : undefined
      }
      title={labels.heading}
      variant="frame"
    >
      <div className="grid gap-3">
        <div className="flex items-start justify-between gap-3">
          <div className="grid min-w-0 gap-0.5">
            <h3 className="truncate font-medium" id={titleId}>
              {meeting.title}
            </h3>
            <p className="text-muted-foreground text-sm">{meeting.time}</p>
          </div>
          <Badge variant="secondary">{meeting.duration}</Badge>
        </div>
        {meeting.description ? (
          <p className="text-muted-foreground text-sm">{meeting.description}</p>
        ) : null}
        {meeting.people?.length || meeting.tag ? (
          <div className="flex flex-wrap items-center gap-2">
            {meeting.people?.length ? (
              <PeopleAvatars
                aria-label={labels.people}
                people={meeting.people}
                size="sm"
              />
            ) : null}
            {meeting.tag ? <CardBadge {...meeting.tag} /> : null}
          </div>
        ) : null}
      </div>
      {onJoin ? (
        <div className="-mx-(--card-space) -mb-(--card-space)">
          <Separator />
          <CardFooter className="px-5 py-3">
            <Button
              aria-label={labels.joinTo(meeting.title)}
              onClick={() => onJoin(meeting.id)}
              size="sm"
              variant="ghost"
            >
              {meeting.providerIcon ?? <VideoCameraIcon />}
              {labels.join}
            </Button>
          </CardFooter>
        </div>
      ) : null}
    </Widget>
  )
}

/** Grid of meeting cards with description, time, duration, provider icon, tag badge, attendee avatars, a Join button and an optional actions menu; an empty list shows an empty state surface. Composes `Widget`, `AvatarGroup`, `Button` and `StateSurface`. It never fetches or sorts; the app passes the meetings and handles `onJoin` and `onActionSelect`. */
export function ProductivityWidget6({
  actions,
  className,
  error,
  labels: labelsProp,
  meetings,
  onActionSelect,
  onJoin,
  onRetry,
  pending,
}: Readonly<ProductivityWidget6Props>) {
  const labels = { ...defaultProductivityWidget6Labels, ...labelsProp }
  const loadState = widgetLoadState({
    error,
    labels,
    onRetry,
    pending,
    skeleton: <ProductivityWidget6Skeleton label={labels.loading} />,
  })

  if (loadState)
    return (
      <section aria-label={labels.title} className={className}>
        {loadState}
      </section>
    )

  if (meetings.length === 0)
    return (
      <StateSurface
        className={className}
        description={labels.emptyDescription}
        kind="empty"
        title={labels.emptyTitle}
      />
    )

  return (
    <section aria-label={labels.title} className={className}>
      <ul className="grid list-none grid-cols-[repeat(auto-fit,minmax(min(20rem,100%),1fr))] gap-4">
        {meetings.map((meeting) => (
          <li className="min-w-0" key={meeting.id}>
            <MeetingCard
              actions={actions}
              labels={labels}
              meeting={meeting}
              onActionSelect={onActionSelect}
              onJoin={onJoin}
            />
          </li>
        ))}
      </ul>
    </section>
  )
}
