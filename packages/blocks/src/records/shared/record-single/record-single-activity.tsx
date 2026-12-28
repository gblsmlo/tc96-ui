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
import { useEffect, useRef, useState } from 'react'
import { RecordSingleComposer } from './record-single-composer'
import type { RecordSingleLabels, RecordSingleViewer } from './types'

const replyAction = 'reply'

interface RecordSingleActivityProps<D extends ActivityDefinition> extends Omit<
  ActivityFeedProps<D>,
  'composer' | 'footer' | 'renderBody' | 'renderReply' | 'viewerId'
> {
  labels: RecordSingleLabels
  loadingMore?: boolean
  onComment?: (body: string) => Promise<unknown> | void
  onLoadMore?: () => void
  onReply?: (commentId: string, body: string) => Promise<unknown> | void
  viewer?: RecordSingleViewer
}

/** The activity as a conversation: the updates between comments fold into one line unless `foldUpdates` is `false`, a comment is answered inside its thread, more entries load in place from the button after the last one, and the comment field closes the group. */
export function RecordSingleActivity<D extends ActivityDefinition>({
  entries,
  entryActions,
  foldUpdates = true,
  labels,
  loadingMore = false,
  onComment,
  onLoadMore,
  onReply,
  people = [],
  onEntryAction,
  viewer,
  ...feed
}: Readonly<RecordSingleActivityProps<D>>) {
  const [replyingTo, setReplyingTo] = useState<string>()
  const replyTrigger = useRef<HTMLElement>(null)
  const topLevelIds = new Set(entries.map(({ id }) => id))
  const mentionable = people.filter(({ id }) => id !== viewer?.id)

  const actionsOf = (entry: ActivityEntry<D>) => {
    if (entry.kind !== 'comment') return entryActions?.(entry)
    if (!onReply || entry.pending || !topLevelIds.has(entry.id))
      return undefined
    return [
      {
        icon: ArrowBendUpLeftIcon,
        id: replyAction,
        label: labels.replyTo(entry.actor.label),
      },
    ]
  }

  const onAction: ActivityFeedProps<D>['onEntryAction'] = (
    entry,
    actionId,
    details,
  ) => {
    if (entry.kind !== 'comment') {
      onEntryAction?.(entry, actionId, details)
      return
    }
    replyTrigger.current = details.trigger
    setReplyingTo(entry.id)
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
      entryActions={
        actionsOf as ActivityFeedProps<ActivityDefinition>['entryActions']
      }
      foldUpdates={foldUpdates}
      footer={
        onLoadMore ? (
          <Button
            loading={loadingMore}
            onClick={onLoadMore}
            size="sm"
            variant="secondary"
          >
            {labels.loadMore}
          </Button>
        ) : undefined
      }
      onEntryAction={
        onAction as unknown as ActivityFeedProps<ActivityDefinition>['onEntryAction']
      }
      people={people}
      renderReply={(entry) =>
        onReply && replyingTo === entry.id ? (
          <ReplyRow
            entry={entry}
            labels={labels}
            onDone={() => {
              replyTrigger.current?.focus()
              setReplyingTo(undefined)
            }}
            onReply={onReply}
            people={mentionable}
            viewer={viewer}
          />
        ) : undefined
      }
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
    <ActivityItem
      kind="comment"
      person={viewer && { imageUrl: viewer.imageUrl, label: viewer.name }}
    >
      <RecordSingleComposer
        inputRef={field}
        label={labels.replyTo(entry.actor.label)}
        labels={labels}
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
    <Avatar aria-hidden="true" size="sm">
      {viewer.imageUrl ? <AvatarImage alt="" src={viewer.imageUrl} /> : null}
      <AvatarFallback>{getInitials(viewer.name)}</AvatarFallback>
    </Avatar>
  )
}
