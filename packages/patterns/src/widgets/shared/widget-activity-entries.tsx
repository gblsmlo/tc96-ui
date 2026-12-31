import { cn } from '@tc96/utils'
import { type ReactElement, type ReactNode, useMemo } from 'react'
import { ActivityEntryItem } from '../../activity/components/activity-entry-item'
import { ActivityGroup } from '../../activity/composition/activity-group/activity-group'
import type { ActivityDefinition, ActivityEntry } from '../../activity/core'
import { useActivityNow } from '../../activity/hooks/use-activity-now'
import { defineActivity } from '../../activity/lib/activity-schema'
import { usePatternTexts } from '../../locale/use-pattern-texts'
import { defaultWidgetTexts } from '../lib/texts'
import { useLocaleTag } from '@tc96/primitives/lib/locale'

/** Props of `WidgetActivityEntries`. */
export interface WidgetActivityEntriesProps {
  /** Accessible name of the list. */
  'aria-label': string
  className?: string
  /** Text shown when there are no entries. Defaults to `No activities`. */
  emptyLabel?: ReactNode
  /** The entries in display order. */
  entries: readonly ActivityEntry[]
  /** The language of the times; `en-US` by default. */
  locale?: string
  /** The reference instant of the relative times; without it the clock is read on every render and refreshes once a minute. */
  now?: Date
  /** Resolves connector labels and states of the entries; none by default. */
  schema?: ActivityDefinition
  /** The IANA time zone that decides what day it is; the viewer's by default. */
  timeZone?: string
}

/** The `ActivityGroup` of a widget: one `ActivityItem` per entry or the empty text. */
export function WidgetActivityEntries({
  'aria-label': ariaLabel,
  className,
  emptyLabel: emptyLabelProp,
  entries,
  locale: localeProp,
  now: nowProp,
  schema: schemaProp,
  timeZone,
}: Readonly<WidgetActivityEntriesProps>): ReactElement {
  const texts = usePatternTexts('widgets', defaultWidgetTexts)
  const emptyLabel = emptyLabelProp ?? texts.noActivities
  const locale = useLocaleTag(localeProp)
  const schema = useMemo(
    () =>
      schemaProp ??
      defineActivity({
        labels: {
          empty: texts.noActivities,
          filter: texts.filterActivities,
          title: texts.activities,
        },
        version: 1,
      }),
    [schemaProp, texts],
  )
  const now = useActivityNow(nowProp)

  if (!entries.length)
    return (
      <p
        className={cn('text-muted-foreground text-sm', className)}
        data-slot="activity-feed-empty"
      >
        {emptyLabel}
      </p>
    )

  return (
    <ActivityGroup aria-label={ariaLabel} className={className} role="group">
      {entries.map((entry) => (
        <ActivityEntryItem
          commentVariant="plain"
          entry={entry}
          key={entry.id}
          locale={locale}
          now={now}
          schema={schema}
          timeZone={timeZone}
        />
      ))}
    </ActivityGroup>
  )
}
