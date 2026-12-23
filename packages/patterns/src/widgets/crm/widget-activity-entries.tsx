import { defaultDateLocale } from '@tc96/core/helpers/date'
import { cn } from '@tc96/utils'
import type { ReactElement, ReactNode } from 'react'
import { ActivityEntryItem } from '../../activity/components/activity-entry-item'
import { ActivityGroup } from '../../activity/composition/activity-group/activity-group'
import type { ActivityDefinition, ActivityEntry } from '../../activity/core'
import { useActivityNow } from '../../activity/hooks/use-activity-now'
import { defineActivity } from '../../activity/lib/activity-schema'
import {
  ExpandableList,
  type WidgetExpandProps,
} from '../shared/expandable-list'

const widgetActivitySchema = defineActivity({
  labels: { empty: 'Sem atividades', filter: 'Filtrar', title: 'Atividades' },
  version: 1,
})

/** Props of `WidgetActivityEntries`. */
export interface WidgetActivityEntriesProps {
  /** Accessible name of the list. */
  'aria-label': string
  className?: string
  /** Text shown when there are no entries. Defaults to `Sem atividades`. */
  emptyLabel?: ReactNode
  /** The entries in display order. */
  entries: readonly ActivityEntry[]
  /** Collapse settings of the list. */
  expand?: WidgetExpandProps
  /** The language of the times; `en-US` by default. */
  locale?: string
  /** The reference instant of the relative times; without it the clock is read on every render and refreshes once a minute. */
  now?: Date
  /** Resolves connector labels and states of the entries; none by default. */
  schema?: ActivityDefinition
  /** The IANA time zone that decides what day it is; the viewer's by default. */
  timeZone?: string
}

/** The `ActivityGroup` of a widget: one `ActivityItem` per entry inside an `ExpandableList`, or the empty text. */
export function WidgetActivityEntries({
  'aria-label': ariaLabel,
  className,
  emptyLabel = 'Sem atividades',
  entries,
  expand,
  locale = defaultDateLocale,
  now: nowProp,
  schema = widgetActivitySchema,
  timeZone,
}: Readonly<WidgetActivityEntriesProps>): ReactElement {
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
    <ExpandableList items={entries} {...expand}>
      {(shown) => (
        <ActivityGroup
          aria-label={ariaLabel}
          className={className}
          role="group"
        >
          {shown.map((entry) => (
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
      )}
    </ExpandableList>
  )
}
