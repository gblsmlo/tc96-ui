'use client'

import { Badge } from '@tc96/primitives/badge'
import { Skeleton } from '@tc96/primitives/skeleton'
import { cn } from '@tc96/utils'
import { type ReactElement, useRef, useState } from 'react'
import {
  formatCollectionText,
  pluralCollectionText,
} from '../../../collection/lib/resolve-collection-texts'
import { RecordGroupShell } from '../../../records/record-group/components/record-group-shell'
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
  unreadActivityIds,
} from '../../lib/activity-runs'
import { groupActivitiesBy } from '../../lib/activity-groups'
import { groupActivitiesByDay } from '../../lib/activity-schema'
import { ActivityDayLabelContext } from '../../store/activity-title'
import { ActivityFilter } from '../activity-filter/activity-filter'
import { ActivityGroup } from '../activity-group/activity-group'
import { ActivityItem } from '../activity-item/activity-item'
import { useLocaleTag } from '@tc96/primitives/lib/locale'

const loadingRows = ['first', 'second', 'third'] as const

/** The whole feed of a record from a schema, the entries and a value: the shell of a `RecordGroup` with the title, the count and the filter popover, one `ActivityGroup` per day, person or kind (`groupBy` of the value) in the order received, an `ActivityItem` per entry and the composer. With `seenAt` what is new has a count after the title and, in the menus of the header and of its entries, the commands that mark it as read, and with `foldUpdates` the updates between comments take one line. With `collapsible` the title shows and hides everything under the header, and what was being written stays. It never filters or sorts: the consumer applies the value it receives to the entries it passes. It is controlled with `value`, or keeps its own value from `defaultValue`. */
export function ActivityFeed<D extends ActivityDefinition>({
  actions,
  brands,
  className,
  collapsible = false,
  collapsibleGroups = false,
  commentVariant,
  composer,
  count,
  defaultOpen = true,
  defaultValue,
  entries,
  entryActions,
  foldUpdates = false,
  footer,
  icons,
  loading = false,
  locale: localeProp,
  now: nowProp,
  onEntryAction,
  onMarkEntryRead,
  onMarkRead,
  onValueChange,
  people,
  readIds,
  renderBody,
  renderReply,
  schema,
  seenAt,
  timeZone,
  value: controlledValue,
  variant = 'plain',
  viewerId,
}: Readonly<ActivityFeedProps<D>>): ReactElement {
  const locale = useLocaleTag(localeProp)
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
  const groupBy = value.groupBy ?? schema.groupBy?.default ?? 'day'
  const unreadIds = unreadActivityIds(entries, seenAt, viewerId, readIds)
  const unreadCount = unreadIds.size
  const resolvedCommentVariant =
    commentVariant ?? schema.comment?.variant ?? 'plain'

  const markEntryRead = (entry: ActivityEntry<D>) => {
    // The menu leaves with its last command, and the focus would leave with it.
    root.current?.focus({ preventScroll: true })
    onMarkEntryRead?.(entry)
  }

  const renderEntry = (entry: ActivityEntry<D>) => (
    <ActivityEntryItem
      brands={brands}
      commentVariant={resolvedCommentVariant}
      entry={entry}
      entryActions={entryActions}
      icons={icons}
      key={entry.id}
      locale={locale}
      now={now}
      onEntryAction={onEntryAction}
      onMarkRead={
        onMarkEntryRead && unreadIds.has(entry.id)
          ? () => markEntryRead(entry)
          : undefined
      }
      renderBody={renderBody}
      renderReply={renderReply}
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

  const renderUndated = (list: readonly ActivityEntry<D>[]) => (
    <ActivityDayLabelContext.Provider value={false}>
      {renderEntries(list)}
    </ActivityDayLabelContext.Provider>
  )

  const renderGroups = (list: readonly ActivityEntry<D>[]) => {
    if (list.length === 0) return null
    if (groupBy === 'day') return renderDays(list)
    if (groupBy === 'none')
      return <ActivityGroup>{renderEntries(list)}</ActivityGroup>
    return groupActivitiesBy(schema, list, groupBy).map((group) => (
      <ActivityGroup
        collapsible={collapsibleGroups}
        key={group.key}
        label={group.label}
      >
        {renderUndated(group.entries)}
      </ActivityGroup>
    ))
  }

  const unreadBadge =
    unreadCount > 0 && labels.unreadCount ? (
      <Badge variant="secondary">
        {formatCollectionText(
          pluralCollectionText(labels.unreadCount, unreadCount, locale),
          { count: unreadCount },
        )}
      </Badge>
    ) : null

  const headerActions = (
    <>
      {actions}
      <ActivityFilter
        icons={icons}
        onMarkRead={onMarkRead}
        onValueChange={setValue}
        people={people}
        schema={schema}
        unreadCount={unreadCount}
        value={value}
      />
    </>
  )

  return (
    <RecordGroupShell
      actions={headerActions}
      aria-busy={loading || undefined}
      chevron="start"
      className={cn('outline-none', className)}
      collapsible={collapsible}
      count={loading ? undefined : count}
      data-slot="activity"
      keepMounted
      meta={unreadBadge}
      onOpenChange={setOpen}
      open={open}
      ref={root}
      tabIndex={onMarkEntryRead ? -1 : undefined}
      title={labels.title}
      variant={variant}
      wrap
    >
      <div className="flex flex-col gap-4 pt-4 pb-1">
        {renderGroups(entries)}
        {entries.length === 0 && loading ? (
          <ActivityGroup>
            {loadingRows.map((row) => (
              <ActivityItem
                aria-hidden="true"
                key={row}
                kind="action"
                icon={<Skeleton className="size-4" />}
              >
                <div className="flex h-8 items-center">
                  <Skeleton className="h-4 w-2/3" />
                </div>
              </ActivityItem>
            ))}
          </ActivityGroup>
        ) : null}
        {entries.length === 0 && !loading ? (
          <p
            className="text-muted-foreground text-sm"
            data-slot="activity-empty"
          >
            {labels.empty}
          </p>
        ) : null}
        {footer && !loading ? (
          <div data-slot="activity-footer">{footer}</div>
        ) : null}
        {composer}
      </div>
    </RecordGroupShell>
  )
}
