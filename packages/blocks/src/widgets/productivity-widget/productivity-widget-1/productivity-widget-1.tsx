'use client'

import { Calendar } from '@tc96/primitives/calendar'
import { calendarDateKey } from '@tc96/core/helpers/calendar-date'
import { cn } from '@tc96/utils'
import { type ReactElement, useState } from 'react'
import { ExpandableList } from '../../shared/expandable-list'
import { Widget } from '@tc96/patterns/widgets/shared/widget'
import { ProductivityWidget1Skeleton } from './productivity-widget-1-skeleton'
import { defaultProductivityWidget1Labels } from './labels'
import type { ProductivityWidget1Props } from './types'

const calendarClassNames = {
  day: 'w-auto bg-muted p-0.5 in-[tr:first-child]:first:rounded-ss-xl in-[tr:first-child]:last:rounded-se-xl in-[tr:last-child]:first:rounded-es-xl in-[tr:last-child]:last:rounded-ee-xl',
  day_button: 'mx-auto not-in-data-selected:hover:bg-background',
  weekday: 'w-auto',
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
export function ProductivityWidget1({
  action,
  calendarProps,
  className,
  defaultSelected = new Date(),
  error,
  events,
  expand,
  labels: labelsProp,
  onRetry,
  onSelect,
  pending,
  selected,
  title,
  ...props
}: Readonly<ProductivityWidget1Props>): ReactElement {
  const labels = { ...defaultProductivityWidget1Labels, ...labelsProp }
  const [internalSelected, setInternalSelected] = useState(defaultSelected)
  const current = selected ?? internalSelected
  const currentKey = dayKeyOf(current)
  const busyDays = [...new Set(events.map((event) => event.date))].map(
    dateOfKey,
  )
  const dayEvents = events.filter((event) => event.date === currentKey)

  return (
    <Widget
      action={action}
      error={error}
      labels={labels}
      onRetry={onRetry}
      pending={pending}
      skeleton={<ProductivityWidget1Skeleton />}
      title={title}
      className={className}
      data-widget="agenda"
      {...props}
    >
      <Calendar
        dayShape="circle"
        defaultMonth={current}
        {...calendarProps}
        className={cn(
          'w-full [&_table]:w-full [&_table]:table-fixed',
          calendarProps?.className,
        )}
        classNames={{ ...calendarClassNames, ...calendarProps?.classNames }}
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
              aria-label={labels.list}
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
          {labels.empty}
        </p>
      )}
    </Widget>
  )
}
