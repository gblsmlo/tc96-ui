'use client'

import { ArrowBendUpLeftIcon } from '@phosphor-icons/react'
import { getInitials } from '@tc96/core/helpers/initials'
import { ActivityComposer } from '@tc96/patterns/activity/composition/activity-composer/activity-composer'
import { ActivityFeed } from '@tc96/patterns/activity/composition/activity-feed/activity-feed'
import { ActivityItem } from '@tc96/patterns/activity/composition/activity-item/activity-item'
import type {
  ActivityCommentEntry,
  ActivityDefinition,
  ActivityEntry,
  ActivityFeedProps,
  ActivityPerson,
} from '@tc96/patterns/activity/core'
import { Avatar, AvatarFallback, AvatarImage } from '@tc96/primitives/avatar'
import { Button } from '@tc96/primitives/button'
import { type ReactNode, useEffect, useRef, useState } from 'react'
import { RecordSingleComposer } from './record-single-composer'
import type { RecordSingleLabels, RecordSingleViewer } from './types'

interface RecordSingleActivityProps<D extends ActivityDefinition> extends Omit<
  ActivityFeedProps<D>,
  'composer' | 'foldUpdates' | 'renderBody' | 'renderReply' | 'viewerId'
> {
  labels: RecordSingleLabels
  onComment?: (body: string) => Promise<unknown> | void
  onReply?: (commentId: string, body: string) => Promise<unknown> | void
  viewer?: RecordSingleViewer
}

/** The activity as a conversation: the updates between comments fold into one line, a comment is answered inside its thread and the field sits after the last entry. */
export function RecordSingleActivity<D extends ActivityDefinition>({
  entries,
  labels,
  onComment,
  onReply,
  people = [],
  renderTrailing,
  viewer,
  ...feed
}: Readonly<RecordSingleActivityProps<D>>) {
  const [replyingTo, setReplyingTo] = useState<string>()
  const replyButtons = useRef(new Map<string, HTMLButtonElement>())
  const topLevelIds = new Set(entries.map(({ id }) => id))
  const mentionable = people.filter(({ id }) => id !== viewer?.id)

  const trailingOf = (entry: ActivityEntry<D>) => {
    if (entry.kind !== 'comment') return renderTrailing?.(entry)
    if (!onReply || entry.pending || !topLevelIds.has(entry.id))
      return undefined
    const replying = replyingTo === entry.id
    return (
      <Button
        aria-expanded={replying}
        aria-label={labels.replyTo(entry.actor.label)}
        onClick={() => setReplyingTo(replying ? undefined : entry.id)}
        ref={(button: HTMLButtonElement | null) => {
          if (button) replyButtons.current.set(entry.id, button)
          else replyButtons.current.delete(entry.id)
        }}
        size="icon-sm"
        variant="ghost"
      >
        <ArrowBendUpLeftIcon aria-hidden="true" />
      </Button>
    )
  }

  return (
    <ActivityFeed<ActivityDefinition>
      {...(feed as unknown as ActivityFeedProps<ActivityDefinition>)}
      composer={
        onComment ? (
          <ActivityComposer leading={<ViewerAvatar viewer={viewer} />}>
            <RecordSingleComposer
              label={labels.comment}
              labels={labels}
              onSend={onComment}
              people={mentionable}
              placeholder={labels.commentPlaceholder}
            />
          </ActivityComposer>
        ) : undefined
      }
      entries={entries as readonly ActivityEntry[]}
      foldUpdates
      people={people}
      renderReply={(entry) =>
        onReply && replyingTo === entry.id ? (
          <ReplyRow
            entry={entry}
            labels={labels}
            onDone={() => {
              replyButtons.current.get(entry.id)?.focus()
              setReplyingTo(undefined)
            }}
            onReply={onReply}
            people={mentionable}
            viewer={viewer}
          />
        ) : undefined
      }
      renderTrailing={trailingOf as (entry: ActivityEntry) => ReactNode}
      viewerId={viewer?.id}
    />
  )
}

interface ReplyRowProps {
  entry: ActivityCommentEntry
  labels: RecordSingleLabels
  onDone: () => void
  onReply: (commentId: string, body: string) => Promise<unknown> | void
  people: readonly ActivityPerson[]
  viewer?: RecordSingleViewer
}

function ReplyRow({
  entry,
  labels,
  onDone,
  onReply,
  people,
  viewer,
}: Readonly<ReplyRowProps>) {
  const field = useRef<HTMLDivElement>(null)

  useEffect(() => field.current?.focus(), [])

  return (
    <ActivityItem kind="comment" leading={<ViewerAvatar viewer={viewer} />}>
      <RecordSingleComposer
        inputRef={field}
        label={labels.replyTo(entry.actor.label)}
        labels={labels}
        layout="adaptive"
        onSend={async (body) => {
          await onReply(entry.id, body)
          onDone()
        }}
        people={people}
        placeholder={labels.replyPlaceholder}
      />
    </ActivityItem>
  )
}

function ViewerAvatar({ viewer }: Readonly<{ viewer?: RecordSingleViewer }>) {
  if (!viewer) return null
  return (
    <Avatar aria-hidden="true">
      {viewer.imageUrl ? <AvatarImage alt="" src={viewer.imageUrl} /> : null}
      <AvatarFallback>{getInitials(viewer.name)}</AvatarFallback>
    </Avatar>
  )
}
