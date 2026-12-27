'use client'

import { defaultDateLocale } from '@tc96/core/helpers/date'
import { Badge } from '@tc96/primitives/badge'
import { Button } from '@tc96/primitives/button'
import { Collapsible, CollapsiblePanel } from '@tc96/primitives/collapsible'
import { Skeleton } from '@tc96/primitives/skeleton'
import { cn } from '@tc96/utils'
import { type ReactElement, useRef, useState } from 'react'
import {
  formatCollectionText,
  pluralCollectionText,
} from '../../../collection/lib/resolve-collection-texts'
import { recordGroupPanelClassName } from '../../../record-group/lib/variants'
import { ActivityEntryItem } from '../../components/activity-entry-item'
import { ActivityUpdates } from '../../components/activity-updates'
import type {
  ActivityDefinition,
  ActivityEntry,
  ActivityFeedProps,
} from '../../core'
import { useActivityNow } from '../../hooks/use-activity-now'
import { useActivityValue } from '../../hooks/use-activity-value'
import {
  activityActorLabels,
  splitActivityRuns,
  splitUnreadActivities,
} from '../../lib/activity-runs'
import { groupActivitiesByDay } from '../../lib/activity-schema'
import { ActivityDayLabelContext } from '../../store/activity-title'
import { Activity } from '../activity/activity'
import { ActivityFilter } from '../activity-filter/activity-filter'
import { ActivityGroup } from '../activity-group/activity-group'
import { ActivityHeader } from '../activity-header/activity-header'
import { ActivityItem } from '../activity-item/activity-item'

const loadingRows = ['first', 'second', 'third'] as const

/** The whole feed of a record from a schema, the entries and a value: the header with the title, the count and the filter popover, one `ActivityGroup` per day in the order received, an `ActivityItem` per entry and the composer. With `seenAt` what is new has its own group and a count after the title, and with `foldUpdates` the updates between comments take one line. With `collapsible` the title shows and hides everything under the header, and what was being written stays. It never filters or sorts: the consumer applies the value it receives to the entries it passes. It is controlled with `value`, or keeps its own value from `defaultValue`. */
export function ActivityFeed<D extends ActivityDefinition>({
  actions,
  className,
  collapsible = false,
  collapsibleGroups = false,
  commentVariant,
  composer,
  count,
  defaultOpen = true,
  defaultValue,
  entries,
  foldUpdates = false,
  icons,
  loading = false,
  locale = defaultDateLocale,
  now: nowProp,
  onMarkRead,
  onValueChange,
  people,
  renderBody,
  renderLeading,
  renderReply,
  renderTrailing,
  schema,
  seenAt,
  timeZone,
  value: controlledValue,
  variant = 'plain',
  viewerId,
}: Readonly<ActivityFeedProps<D>>): ReactElement {
  const root = useRef<HTMLElement>(null)
  const [open, setOpen] = useState(defaultOpen)
  const now = useActivityNow(nowProp)
  const [value, setValue] = useActivityValue(
    schema,
    controlledValue,
    defaultValue,
    onValueChange,
  )
  const { labels } = schema
  const {
    after,
    before,
    count: unreadCount,
    unread,
  } = splitUnreadActivities(
    entries,
    labels.unread ? seenAt : undefined,
    viewerId,
  )
  const resolvedCommentVariant =
    commentVariant ?? schema.comment?.variant ?? 'plain'

  const renderEntry = (entry: ActivityEntry<D>) => (
    <ActivityEntryItem
      commentVariant={resolvedCommentVariant}
      entry={entry}
      icons={icons}
      key={entry.id}
      locale={locale}
      now={now}
      renderBody={renderBody}
      renderLeading={renderLeading}
      renderReply={renderReply}
      renderTrailing={renderTrailing}
      schema={schema}
      timeZone={timeZone}
    />
  )

  const renderEntries = (list: readonly ActivityEntry<D>[]) => {
    const { updates } = labels
    if (!foldUpdates || !updates) return list.map(renderEntry)
    return splitActivityRuns(schema, list).map((run) =>
      run.length > 1 ? (
        <ActivityUpdates
          key={run[0]?.id}
          label={formatCollectionText(updates, {
            actors: new Intl.ListFormat(locale).format(
              activityActorLabels(schema, run),
            ),
            count: run.length,
          })}
        >
          {run.map(renderEntry)}
        </ActivityUpdates>
      ) : (
        run.map(renderEntry)
      ),
    )
  }

  const renderDays = (list: readonly ActivityEntry<D>[]) =>
    groupActivitiesByDay(list, { locale, now, timeZone }).map((day, index) => (
      <ActivityGroup
        collapsible={collapsibleGroups}
        key={`${day.key}-${index}`}
        label={day.label}
      >
        {renderEntries(day.entries)}
      </ActivityGroup>
    ))

  const unreadBadge =
    unreadCount > 0 && labels.unreadCount ? (
      <Badge variant="secondary">
        {formatCollectionText(
          pluralCollectionText(labels.unreadCount, unreadCount, locale),
          { count: unreadCount },
        )}
      </Badge>
    ) : null

  const header = (
    <ActivityHeader
      collapsible={collapsible}
      count={
        unreadBadge ? (
          <span className="flex items-center gap-2">
            {count}
            {unreadBadge}
          </span>
        ) : (
          count
        )
      }
      title={labels.title}
    >
      {actions}
      {unreadCount > 0 && onMarkRead && labels.markRead ? (
        <Button
          onClick={() => {
            // The button leaves with the last unread entry, and the focus would leave with it.
            root.current?.focus({ preventScroll: true })
            onMarkRead()
          }}
          size="sm"
          variant="ghost"
        >
          {labels.markRead}
        </Button>
      ) : null}
      <ActivityFilter
        icons={icons}
        onValueChange={setValue}
        people={people}
        schema={schema}
        value={value}
      />
    </ActivityHeader>
  )

  const body = (
    <>
      {renderDays(before)}
      {unread.length > 0 ? (
        <ActivityGroup data-unread="" label={labels.unread}>
          <ActivityDayLabelContext.Provider value={false}>
            {renderEntries(unread)}
          </ActivityDayLabelContext.Provider>
        </ActivityGroup>
      ) : null}
      {renderDays(after)}
      {entries.length === 0 && loading ? (
        <ActivityGroup>
          {loadingRows.map((row) => (
            <ActivityItem
              aria-hidden="true"
              key={row}
              kind="action"
              leading={<Skeleton className="size-8 rounded-full" />}
            >
              <div className="flex h-8 items-center">
                <Skeleton className="h-4 w-2/3" />
              </div>
            </ActivityItem>
          ))}
        </ActivityGroup>
      ) : null}
      {entries.length === 0 && !loading ? (
        <p className="text-muted-foreground text-sm" data-slot="activity-empty">
          {labels.empty}
        </p>
      ) : null}
      {composer}
    </>
  )

  return (
    <Activity
      aria-busy={loading || undefined}
      className={cn('outline-none', className)}
      ref={root}
      tabIndex={onMarkRead ? -1 : undefined}
      variant={variant}
    >
      {collapsible ? (
        <Collapsible onOpenChange={setOpen} open={open}>
          {header}
          <CollapsiblePanel
            className={recordGroupPanelClassName('plain')}
            inert={!open}
            keepMounted
          >
            <div className="flex flex-col gap-4 pt-4 pb-1">{body}</div>
          </CollapsiblePanel>
        </Collapsible>
      ) : (
        <>
          {header}
          {body}
        </>
      )}
    </Activity>
  )
}
