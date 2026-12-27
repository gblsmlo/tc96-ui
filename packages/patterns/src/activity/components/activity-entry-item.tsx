'use client'

import type { ReactElement, ReactNode } from 'react'
import { ActivityComment } from '../composition/activity-comment/activity-comment'
import { ActivityConnectorStatus } from '../composition/activity-connector-status/activity-connector-status'
import { ActivityItem } from '../composition/activity-item/activity-item'
import { ActivityReplies } from '../composition/activity-replies/activity-replies'
import { ActivitySentence } from '../composition/activity-sentence/activity-sentence'
import { ActivityTime } from '../composition/activity-time/activity-time'
import type {
  ActivityCommentEntry,
  ActivityCommentVariant,
  ActivityDefinition,
  ActivityEntry,
} from '../core'
import type { ActivityIconMap } from '../lib/activity-icons'
import { ActivityLeading } from './activity-leading'

export interface ActivityEntryItemProps<D extends ActivityDefinition> {
  commentVariant: ActivityCommentVariant
  entry: ActivityEntry<D>
  icons?: ActivityIconMap
  locale: string
  now: Date
  renderBody?: (entry: ActivityCommentEntry) => ReactNode
  renderLeading?: (entry: ActivityEntry<D>) => ReactNode
  renderReply?: (entry: ActivityCommentEntry) => ReactNode
  renderTrailing?: (entry: ActivityEntry<D>) => ReactNode
  schema: D
  timeZone?: string
}

export function ActivityEntryItem<D extends ActivityDefinition>({
  commentVariant,
  entry,
  icons,
  locale,
  now,
  renderBody,
  renderLeading,
  renderReply,
  renderTrailing,
  schema,
  timeZone,
}: Readonly<ActivityEntryItemProps<D>>): ReactElement {
  const connectorLabel = (id: string) =>
    schema.connectors?.find((connector) => connector.id === id)?.label ?? id
  const connectorIcon = (id: string) =>
    schema.connectors?.find((connector) => connector.id === id)?.icon

  const time = (
    <ActivityTime at={entry.at} locale={locale} now={now} timeZone={timeZone} />
  )

  const leadingOf = (): ReactNode => {
    const custom = renderLeading?.(entry)
    if (custom !== undefined) return custom
    if (entry.kind === 'connector') {
      return (
        <ActivityLeading
          icon={connectorIcon(entry.connector)}
          icons={icons}
          label={connectorLabel(entry.connector)}
          person={false}
        />
      )
    }
    const { actor } = entry
    if (actor.kind === 'person') {
      return (
        <ActivityLeading
          icons={icons}
          imageUrl={actor.imageUrl}
          label={actor.label}
          person
        />
      )
    }
    if (actor.kind === 'system') {
      return (
        <ActivityLeading
          icon={actor.icon ?? 'automation'}
          icons={icons}
          label={actor.label}
          person={false}
        />
      )
    }
    return (
      <ActivityLeading
        icon={connectorIcon(actor.connector)}
        icons={icons}
        label={connectorLabel(actor.connector)}
        person={false}
      />
    )
  }

  const trailing = renderTrailing?.(entry)

  if (entry.kind === 'comment') {
    const isCard = commentVariant === 'card'
    const reply = renderReply?.(entry)
    const edited =
      entry.edited && schema.labels.edited ? (
        <span className="text-muted-foreground text-xs">
          {schema.labels.edited}
        </span>
      ) : null
    return (
      <ActivityItem
        framed={isCard}
        kind="comment"
        leading={leadingOf()}
        replies={
          entry.replies?.length || reply ? (
            <ActivityReplies>
              {entry.replies?.map((answer) => (
                <ActivityEntryItem
                  commentVariant={commentVariant}
                  entry={{ ...answer, replies: undefined }}
                  icons={icons}
                  key={answer.id}
                  locale={locale}
                  now={now}
                  renderBody={renderBody}
                  renderLeading={renderLeading}
                  renderTrailing={renderTrailing}
                  schema={schema}
                  timeZone={timeZone}
                />
              ))}
              {reply}
            </ActivityReplies>
          ) : undefined
        }
        trailing={isCard ? undefined : trailing}
      >
        <ActivityComment
          actions={isCard ? trailing : undefined}
          actor={entry.actor.label}
          time={
            entry.pending && schema.labels.sending ? (
              <span className="text-muted-foreground text-xs">
                {schema.labels.sending}
              </span>
            ) : (
              <>
                {time}
                {edited ? <> {edited}</> : null}
              </>
            )
          }
          variant={commentVariant}
          verb={entry.verb ?? schema.labels.commented}
        >
          {renderBody ? renderBody(entry) : entry.body}
        </ActivityComment>
      </ActivityItem>
    )
  }

  if (entry.kind === 'connector') {
    return (
      <ActivityItem kind="connector" leading={leadingOf()} trailing={trailing}>
        <ActivitySentence
          actor={connectorLabel(entry.connector)}
          object={entry.object}
          time={time}
          verb={entry.verb}
        />
        <ActivityConnectorStatus
          detail={entry.detail}
          locale={locale}
          schema={schema}
          state={entry.state}
        />
      </ActivityItem>
    )
  }

  const actorLabel =
    entry.actor.kind === 'connector'
      ? connectorLabel(entry.actor.connector)
      : entry.actor.label

  return (
    <ActivityItem kind="action" leading={leadingOf()} trailing={trailing}>
      <ActivitySentence
        actor={actorLabel}
        object={entry.object}
        preposition={entry.preposition}
        subject={entry.subject}
        time={time}
        verb={entry.verb}
      />
    </ActivityItem>
  )
}
