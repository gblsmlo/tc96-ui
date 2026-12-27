import {
  ArrowBendUpLeftIcon,
  ArrowCounterClockwiseIcon,
} from '@phosphor-icons/react'
import {
  type ActivityCommentEntry,
  ActivityComposer,
  ActivityFeed,
  ActivityItem,
  type ActivityValue,
  defineActivity,
} from '@tc96/patterns'
import { Button } from '@tc96/primitives/button'
import { toastManager } from '@tc96/primitives/toast'
import { useEffect, useRef, useState } from 'react'
import { activityArgs, applyValue } from '../activity-fixtures.tsx'
import {
  me,
  type RecordActivityEntry,
  type RecordActivitySchema,
} from './activity-api.ts'
import {
  ActivityGate,
  CommentComposer,
  CommentText,
  feedProps,
  PersonAvatar,
  sendOrWarn,
  TaskPage,
} from './activity-parts.tsx'
import {
  type ReadyActivity,
  type RecordActivityOptions,
  useRecordActivity,
} from './use-record-activity.ts'

const { sort: _sort, ...unsorted } = activityArgs.schema

const conversationSchema = defineActivity({
  ...unsorted,
  labels: {
    ...unsorted.labels,
    filter: 'Filtrar',
    markRead: 'Marcar como lidas',
    sending: 'Enviando…',
    unread: 'Novas desde a sua última visita',
    unreadCount: { one: '{count} nova', other: '{count} novas' },
    updates: '{count} atualizações de {actors}',
  },
})

function ReplyRow({
  entry,
  onDone,
  send,
}: Readonly<
  Pick<ReadyActivity, 'send'> & {
    entry: ActivityCommentEntry
    onDone: () => void
  }
>) {
  const field = useRef<HTMLDivElement>(null)

  useEffect(() => field.current?.focus(), [])

  return (
    <ActivityItem kind="comment" leading={<PersonAvatar name={me.label} />}>
      <CommentComposer
        inputRef={field}
        label={`Resposta a ${entry.actor.label}`}
        layout="adaptive"
        onSend={async (body) => {
          const sent = await send({ body, replyTo: entry.id, type: 'comment' })
          if (sent) onDone()
          return sent
        }}
        placeholder="Escreva uma resposta"
      />
    </ActivityItem>
  )
}

function ConversationFeed({ activity, pendingIds, send }: ReadyActivity) {
  const [filters, setFilters] = useState<
    ActivityValue<RecordActivitySchema>['filters']
  >({})
  const [replyingTo, setReplyingTo] = useState<string>()
  const replyButtons = useRef(new Map<string, HTMLButtonElement>())

  const marked = activity.entries.map((entry) =>
    entry.kind === 'comment' && pendingIds.has(entry.id)
      ? { ...entry, pending: true }
      : entry,
  )
  const entries = [...applyValue(marked, { filters })].reverse()
  const topLevelIds = new Set(entries.map(({ id }) => id))

  const retry = async (entryId: string) => {
    if (await sendOrWarn(send, { entryId, type: 'retry' }))
      toastManager.add({ title: 'Audiência criada', type: 'success' })
  }

  const trailingOf = (entry: RecordActivityEntry) => {
    if (entry.kind === 'comment' && topLevelIds.has(entry.id))
      return (
        <Button
          aria-expanded={replyingTo === entry.id}
          aria-label={`Responder a ${entry.actor.label}`}
          onClick={() =>
            setReplyingTo(replyingTo === entry.id ? undefined : entry.id)
          }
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
    if (entry.kind === 'connector' && entry.state === 'failed')
      return (
        <Button
          onClick={() => void retry(entry.id)}
          size="sm"
          variant="outline"
        >
          <ArrowCounterClockwiseIcon aria-hidden="true" />
          Tentar de novo
        </Button>
      )
    return undefined
  }

  return (
    <ActivityFeed<typeof conversationSchema>
      {...feedProps}
      composer={
        <ActivityComposer leading={<PersonAvatar name={me.label} />}>
          <CommentComposer
            onSend={(body) => send({ body, type: 'comment' })}
            placeholder="Comente ou mencione com @"
          />
        </ActivityComposer>
      }
      entries={entries}
      foldUpdates
      onMarkRead={() => void sendOrWarn(send, { type: 'see' })}
      onValueChange={(next) => setFilters(next.filters)}
      people={activityArgs.people}
      renderBody={({ body }) => <CommentText body={body} />}
      renderReply={(entry) =>
        replyingTo === entry.id ? (
          <ReplyRow
            entry={entry}
            onDone={() => {
              replyButtons.current.get(entry.id)?.focus()
              setReplyingTo(undefined)
            }}
            send={send}
          />
        ) : undefined
      }
      renderTrailing={trailingOf}
      schema={conversationSchema}
      seenAt={activity.seenAt}
      value={{ filters }}
      viewerId={me.id}
    />
  )
}

/** The comments lead, in the order they were written, and the updates of the system fold between them. */
export function ConversationPage(props: Readonly<RecordActivityOptions>) {
  const record = useRecordActivity(props)
  return (
    <TaskPage
      footer={
        <ActivityGate record={record}>
          {(ready) => <ConversationFeed {...ready} />}
        </ActivityGate>
      }
    />
  )
}
