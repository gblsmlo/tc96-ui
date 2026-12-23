'use client'

import { Calendar } from '@tc96/primitives/calendar'
import { CardPanel } from '@tc96/primitives/card'
import { calendarDateKey } from '@tc96/core/helpers/calendar-date'
import type { ComponentProps, ReactElement, ReactNode } from 'react'
import { useId, useState } from 'react'
import {
  ExpandableList,
  type WidgetExpandProps,
} from '../shared/expandable-list'
import { WidgetHeader } from '../shared/widget-header'
import { WidgetShell } from '../shared/widget-shell'

/** An event shown on a day of `AgendaWidget`. */
export interface AgendaEvent {
  /** Color of the event marker. Defaults to `var(--chart-1)`. */
  color?: string
  /** Calendar day of the event as `YYYY-MM-DD`. */
  date: string
  /** End time, already formatted. */
  endLabel?: ReactNode
  /** Stable key of the event. */
  id: string
  /** Start time, already formatted. */
  startLabel?: ReactNode
  /** Event name. */
  title: ReactNode
}

/** Props of `AgendaWidget`. */
export interface AgendaWidgetProps extends Omit<
  ComponentProps<'div'>,
  'children' | 'onSelect' | 'title'
> {
  /** Control shown at the end of the header, such as a link or a menu. */
  action?: ReactNode
  /**
   * Extra props for the calendar, except the ones the widget controls (`mode`,
   * `modifiers`, `modifiersClassNames`, `onSelect` and `selected`).
   */
  calendarProps?: Omit<
    ComponentProps<typeof Calendar>,
    'mode' | 'modifiers' | 'modifiersClassNames' | 'onSelect' | 'selected'
  >
  /** Initial day when the selection is uncontrolled. Defaults to today. */
  defaultSelected?: Date
  /**
   * Text shown when the selected day has no events. Defaults to `No events`.
   */
  emptyLabel?: ReactNode
  /** Collapse settings of the event list. */
  expand?: WidgetExpandProps
  /**
   * All events; the list shows the ones of the selected day and the calendar
   * marks the days that have events.
   */
  events: readonly AgendaEvent[]
  /** Accessible name of the event list. Defaults to `Events of the day`. */
  listLabel?: string
  /** Called with the day the user picks in the calendar. */
  onSelect?: (date: Date) => void
  /** Controls the selected day. */
  selected?: Date
  /** Card heading; also names the card region. */
  title: ReactNode
}

function dayKeyOf(date: Date): string {
  return calendarDateKey({
    day: date.getDate(),
    month: date.getMonth() + 1,
    year: date.getFullYear(),
  })
}

function dateOfKey(key: string): Date {
  const [year = 0, month = 1, day = 1] = key.split('-').map(Number)
  return new Date(year, month - 1, day)
}

/** Card with a calendar and the list of events of the selected day. */
export function AgendaWidget({
  action,
  calendarProps,
  className,
  defaultSelected = new Date(),
  emptyLabel = 'No events',
  expand,
  events,
  listLabel = 'Events of the day',
  onSelect,
  selected,
  title,
  ...props
}: Readonly<AgendaWidgetProps>): ReactElement {
  const titleId = useId()
  const [internalSelected, setInternalSelected] = useState(defaultSelected)
  const current = selected ?? internalSelected
  const currentKey = dayKeyOf(current)
  const busyDays = [...new Set(events.map((event) => event.date))].map(
    dateOfKey,
  )
  const dayEvents = events.filter((event) => event.date === currentKey)

  return (
    <WidgetShell
      density="medium"
      aria-labelledby={titleId}
      className={className}
      data-widget="agenda"
      {...props}
    >
      <WidgetHeader action={action} title={title} titleId={titleId} />
      <CardPanel className="grid gap-5">
        <Calendar
          className="mx-auto"
          defaultMonth={current}
          {...calendarProps}
          mode="single"
          modifiers={{ busy: busyDays }}
          modifiersClassNames={{
            busy: 'font-semibold underline underline-offset-4',
          }}
          onSelect={(date) => {
            if (!date) return
            if (selected === undefined) setInternalSelected(date)
            onSelect?.(date)
          }}
          selected={current}
        />
        {dayEvents.length ? (
          <ExpandableList items={dayEvents} {...expand}>
            {(shown) => (
              <ul
                aria-label={listLabel}
                className="divide-y divide-border/40"
                data-slot="agenda-events"
              >
                {shown.map((event) => (
                  <li
                    className="flex items-center gap-3 py-3 first:pt-0 last:pb-0"
                    data-slot="agenda-event"
                    key={event.id}
                  >
                    <span
                      aria-hidden="true"
                      className="size-2 shrink-0 rounded-full"
                      style={{
                        backgroundColor: event.color ?? 'var(--chart-1)',
                      }}
                    />
                    <span className="min-w-0 flex-1 truncate font-medium text-sm">
                      {event.title}
                    </span>
                    {event.startLabel || event.endLabel ? (
                      <span className="shrink-0 text-muted-foreground text-xs tabular-nums">
                        {event.startLabel}
                        {event.startLabel && event.endLabel ? ' – ' : null}
                        {event.endLabel}
                      </span>
                    ) : null}
                  </li>
                ))}
              </ul>
            )}
          </ExpandableList>
        ) : (
          <p className="text-muted-foreground text-sm" data-slot="agenda-empty">
            {emptyLabel}
          </p>
        )}
      </CardPanel>
    </WidgetShell>
  )
}
