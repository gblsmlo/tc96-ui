'use client'

import { defaultDateLocale } from '@tc96/core/helpers/date'
import { Skeleton } from '@tc96/primitives/skeleton'
import type { ReactElement } from 'react'
import { ActivityEntryItem } from '../../components/activity-entry-item'
import type { ActivityDefinition, ActivityFeedProps } from '../../core'
import { useActivityNow } from '../../hooks/use-activity-now'
import { useActivityValue } from '../../hooks/use-activity-value'
import { groupActivitiesByDay } from '../../lib/activity-schema'
import { Activity } from '../activity/activity'
import { ActivityFilter } from '../activity-filter/activity-filter'
import { ActivityGroup } from '../activity-group/activity-group'
import { ActivityHeader } from '../activity-header/activity-header'
import { ActivityItem } from '../activity-item/activity-item'

const loadingRows = ['first', 'second', 'third'] as const

/** The whole feed of a record from a schema, the entries and a value: the header with the title, the count and the filter popover, one `ActivityGroup` per day in the order received, an `ActivityItem` per entry and the composer. It never filters or sorts: the consumer applies the value it receives to the entries it passes. It is controlled with `value`, or keeps its own value from `defaultValue`. */
export function ActivityFeed<D extends ActivityDefinition>({
  actions,
  className,
  collapsibleGroups = false,
  commentVariant,
  composer,
  count,
  defaultValue,
  entries,
  icons,
  loading = false,
  locale = defaultDateLocale,
  now: nowProp,
  onValueChange,
  people,
  renderBody,
  renderLeading,
  renderTrailing,
  schema,
  timeZone,
  value: controlledValue,
  variant = 'plain',
}: Readonly<ActivityFeedProps<D>>): ReactElement {
  const now = useActivityNow(nowProp)
  const [value, setValue] = useActivityValue(
    schema,
    controlledValue,
    defaultValue,
    onValueChange,
  )
  const days = groupActivitiesByDay(entries, { locale, now, timeZone })
  const resolvedCommentVariant =
    commentVariant ?? schema.comment?.variant ?? 'plain'

  return (
    <Activity
      aria-busy={loading || undefined}
      className={className}
      variant={variant}
    >
      <ActivityHeader count={count} title={schema.labels.title}>
        {actions}
        <ActivityFilter
          icons={icons}
          onValueChange={setValue}
          people={people}
          schema={schema}
          value={value}
        />
      </ActivityHeader>
      {days.map((day, index) => (
        <ActivityGroup
          collapsible={collapsibleGroups}
          key={`${day.key}-${index}`}
          label={day.label}
        >
          {day.entries.map((entry) => (
            <ActivityEntryItem
              commentVariant={resolvedCommentVariant}
              entry={entry}
              icons={icons}
              key={entry.id}
              locale={locale}
              now={now}
              renderBody={renderBody}
              renderLeading={renderLeading}
              renderTrailing={renderTrailing}
              schema={schema}
              timeZone={timeZone}
            />
          ))}
        </ActivityGroup>
      ))}
      {days.length === 0 && loading ? (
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
      {days.length === 0 && !loading ? (
        <p className="text-muted-foreground text-sm" data-slot="activity-empty">
          {schema.labels.empty}
        </p>
      ) : null}
      {composer}
    </Activity>
  )
}
