import { CardPanel } from '@tc96/primitives/card'
import type { ComponentProps, ReactElement, ReactNode } from 'react'
import { useId } from 'react'
import type { ActivityDefinition, ActivityEntry } from '../../activity/core'
import type { WidgetExpandProps } from '../shared/expandable-list'
import { WidgetHeader } from '../shared/widget-header'
import { WidgetShell } from '../shared/widget-shell'
import { WidgetActivityEntries } from './widget-activity-entries'

/** Props of `ActivityFeedWidget`. */
export interface ActivityFeedWidgetProps extends Omit<
  ComponentProps<'div'>,
  'children' | 'title'
> {
  /** Control shown at the end of the header, such as a link or a menu. */
  action?: ReactNode
  /** Collapse settings of the list. */
  expand?: WidgetExpandProps
  /** Text shown when there are no entries. Defaults to `Sem atividades`. */
  emptyLabel?: ReactNode
  /** Entries in display order, newest first; `at` is an ISO 8601 instant. */
  entries: readonly ActivityEntry[]
  /**
   * Accessible name of the list. Defaults to the title when it is a string,
   * else `Atividades`.
   */
  listLabel?: string
  /** The language of the times; `pt-BR` by default. */
  locale?: string
  /** The reference instant of the relative times; without it, the time of the first render. */
  now?: Date
  /** Resolves the connector labels and states of the entries; none by default. */
  schema?: ActivityDefinition
  /** Card heading; also names the card region. */
  title: ReactNode
  /** The IANA time zone that decides what day it is; the viewer's by default. */
  timeZone?: string
}

/** Card with a feed of recent activity entries. */
export function ActivityFeedWidget({
  action,
  className,
  entries,
  expand,
  emptyLabel,
  listLabel,
  locale,
  now,
  schema,
  timeZone,
  title,
  ...props
}: Readonly<ActivityFeedWidgetProps>): ReactElement {
  const titleId = useId()

  return (
    <WidgetShell
      density="medium"
      aria-labelledby={titleId}
      className={className}
      data-widget="activity-feed"
      {...props}
    >
      <WidgetHeader action={action} title={title} titleId={titleId} />
      <CardPanel className="grid gap-5">
        <WidgetActivityEntries
          aria-label={
            listLabel ?? (typeof title === 'string' ? title : 'Atividades')
          }
          emptyLabel={emptyLabel}
          entries={entries}
          expand={expand}
          locale={locale}
          now={now}
          schema={schema}
          timeZone={timeZone}
        />
      </CardPanel>
    </WidgetShell>
  )
}
