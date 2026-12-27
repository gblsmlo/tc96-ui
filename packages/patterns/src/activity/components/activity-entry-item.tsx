'use client'

import { CheckIcon } from '@phosphor-icons/react'
import type { ReactElement, ReactNode } from 'react'
import { ActivityComment } from '../composition/activity-comment/activity-comment'
import { ActivityConnectorStatus } from '../composition/activity-connector-status/activity-connector-status'
import { ActivityItem } from '../composition/activity-item/activity-item'
import { ActivityReplies } from '../composition/activity-replies/activity-replies'
import { ActivitySentence } from '../composition/activity-sentence/activity-sentence'
import { ActivityTime } from '../composition/activity-time/activity-time'
import type {
  ActivityBrandMap,
  ActivityCommentEntry,
  ActivityCommentVariant,
  ActivityDefinition,
  ActivityEntry,
  ActivityFeedProps,
  ConnectorIdOf,
} from '../core'
import {
  type ActivityIconMap,
  resolveActivityIcon,
} from '../lib/activity-icons'
import { ActivityBody } from './activity-body'
import { ActivityBrandImage } from './activity-brand'
import { ActivityEntryActions } from './activity-entry-actions'

const markReadAction = 'activity:mark-read'

export interface ActivityEntryItemProps<D extends ActivityDefinition> {
  brands?: ActivityBrandMap<D>
  commentVariant: ActivityCommentVariant
  entry: ActivityEntry<D>
  entryActions?: ActivityFeedProps<D>['entryActions']
  icons?: ActivityIconMap
  locale: string
  now: Date
  onEntryAction?: ActivityFeedProps<D>['onEntryAction']
  onMarkRead?: () => void
  renderBody?: (entry: ActivityCommentEntry) => ReactNode
  renderReply?: (entry: ActivityCommentEntry) => ReactNode
  schema: D
  timeZone?: string
}

const entryName = <D extends ActivityDefinition>(
  entry: ActivityEntry<D>,
  actor: string,
  commented: string | undefined,
) =>
  (entry.kind === 'comment'
    ? [actor, entry.verb ?? commented]
    : entry.kind === 'connector'
      ? [actor, entry.verb, entry.object]
      : [actor, entry.verb, entry.subject, entry.preposition, entry.object]
  )
    .filter(Boolean)
    .join(' ')

export function ActivityEntryItem<D extends ActivityDefinition>({
  brands,
  commentVariant,
  entry,
  entryActions,
  icons,
  locale,
  now,
  onEntryAction,
  onMarkRead,
  renderBody,
  renderReply,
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

  const iconName = (): string | undefined => {
    if (entry.kind === 'connector') return connectorIcon(entry.connector)
    const { actor } = entry
    if (actor.kind === 'person') return undefined
    if (actor.kind === 'system') return actor.icon ?? 'automation'
    return connectorIcon(actor.connector)
  }
  const person =
    entry.kind !== 'connector' && entry.actor.kind === 'person'
      ? entry.actor
      : undefined
  const Icon = resolveActivityIcon(iconName(), icons)
  const connectorId: ConnectorIdOf<D> | undefined =
    entry.kind === 'connector'
      ? entry.connector
      : entry.actor.kind === 'connector'
        ? entry.actor.connector
        : undefined
  const brand = connectorId ? brands?.[connectorId] : undefined
  const icon = brand ? (
    <ActivityBrandImage brand={brand} />
  ) : Icon ? (
    <Icon />
  ) : null

  const actorLabel =
    entry.kind === 'connector'
      ? connectorLabel(entry.connector)
      : entry.actor.kind === 'connector'
        ? connectorLabel(entry.actor.connector)
        : entry.actor.label

  const { entryActions: actionsLabel, markEntryRead } = schema.labels
  const actions = [
    ...(onEntryAction ? (entryActions?.(entry) ?? []) : []),
    ...(onMarkRead && markEntryRead
      ? [{ icon: CheckIcon, id: markReadAction, label: markEntryRead }]
      : []),
  ]
  const trailing =
    actionsLabel && actions.length > 0 ? (
      <ActivityEntryActions
        actions={actions}
        label={`${actionsLabel}: ${entryName(entry, actorLabel, schema.labels.commented)}`}
        onAction={(actionId, details) =>
          actionId === markReadAction
            ? onMarkRead?.()
            : onEntryAction?.(entry, actionId, details)
        }
      />
    ) : undefined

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
        icon={icon}
        person={person}
        replies={
          entry.replies?.length || reply ? (
            <ActivityReplies>
              {entry.replies?.map((answer) => (
                <ActivityEntryItem
                  brands={brands}
                  commentVariant={commentVariant}
                  entry={{ ...answer, replies: undefined }}
                  entryActions={entryActions}
                  icons={icons}
                  key={answer.id}
                  locale={locale}
                  now={now}
                  onEntryAction={onEntryAction}
                  renderBody={renderBody}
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
      <ActivityItem kind="connector" icon={icon} trailing={trailing}>
        <ActivitySentence
          actor={actorLabel}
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
        {entry.body ? (
          <ActivityBody slot="activity-connector-body">
            <p className="whitespace-pre-line">{entry.body}</p>
          </ActivityBody>
        ) : null}
      </ActivityItem>
    )
  }

  return (
    <ActivityItem kind="action" icon={icon} person={person} trailing={trailing}>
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
