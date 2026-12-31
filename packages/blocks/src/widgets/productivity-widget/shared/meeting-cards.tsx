import { VideoCameraIcon } from '@phosphor-icons/react'
import { Badge } from '@tc96/primitives/badge'
import { Button } from '@tc96/primitives/button'
import { CardFooter } from '@tc96/primitives/card'
import {
  Widget,
  type WidgetVariant,
} from '@tc96/patterns/widgets/shared/widget'
import { Separator } from '@tc96/primitives/separator'
import { useId } from 'react'
import { CardBadge } from '../../shared/card-badge'
import { PeopleAvatars } from '../../shared/people-avatars'
import { MeetingsSkeleton } from './meetings-skeleton'
import { defaultMeetingLabels } from './labels'
import type { MeetingLabels, Meeting, MeetingsProps } from './types'

interface MeetingCardProps {
  actions: MeetingsProps['actions']
  labels: MeetingLabels
  meeting: Meeting
  onActionSelect?: MeetingsProps['onActionSelect']
  onJoin?: MeetingsProps['onJoin']
  variant: WidgetVariant
}

function MeetingCard({
  actions,
  labels,
  meeting,
  onActionSelect,
  onJoin,
  variant,
}: Readonly<MeetingCardProps>) {
  const titleId = useId()
  const hasPeople = Boolean(meeting.people?.length)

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
      variant={variant}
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
      </div>
      {onJoin || hasPeople || meeting.tag ? (
        <div className="-mx-(--card-space) -mb-(--card-space)">
          <Separator />
          <CardFooter className="flex-wrap gap-3 px-5 py-3">
            {onJoin ? (
              <Button
                aria-label={labels.joinTo(meeting.title)}
                onClick={() => onJoin(meeting.id)}
                size="sm"
                variant="secondary"
              >
                {meeting.providerIcon ?? <VideoCameraIcon />}
                {labels.join}
              </Button>
            ) : null}
            {hasPeople || meeting.tag ? (
              <div className="ms-auto flex items-center gap-2">
                {meeting.tag ? <CardBadge {...meeting.tag} /> : null}
                {meeting.people?.length ? (
                  <PeopleAvatars
                    aria-label={labels.people}
                    people={meeting.people}
                    size="sm"
                  />
                ) : null}
              </div>
            ) : null}
          </CardFooter>
        </div>
      ) : null}
    </Widget>
  )
}

/** Grid of meeting cards, each a `Widget` in the `variant` the block picks; one `Widget` takes the place of the grid while it loads, fails or is empty. It never fetches or sorts. */
export function MeetingCards({
  actions,
  className,
  error,
  labels: labelsProp,
  meetings,
  onActionSelect,
  onJoin,
  onRetry,
  pending,
  variant,
}: Readonly<MeetingsProps & { variant: WidgetVariant }>) {
  const labels = { ...defaultMeetingLabels, ...labelsProp }

  if (pending || error || meetings.length === 0)
    return (
      <Widget
        aria-label={labels.title}
        className={className}
        density="medium"
        empty={{
          description: labels.emptyDescription,
          title: labels.emptyTitle,
        }}
        error={error}
        labels={labels}
        onRetry={onRetry}
        pending={pending}
        skeleton={<MeetingsSkeleton />}
        variant={variant}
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
              variant={variant}
            />
          </li>
        ))}
      </ul>
    </section>
  )
}
