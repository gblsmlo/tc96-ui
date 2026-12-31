'use client'

import { useLocaleTag } from '@tc96/primitives/lib/locale'
import { parseCalendarDateKey } from '@tc96/core/helpers/calendar-date'
import { formatDate, formatRelativeDay } from '@tc96/core/helpers/date'
import { Widget } from '@tc96/patterns/widgets/shared/widget'
import {
  widgetTextClassName,
  widgetValueClassName,
} from '@tc96/patterns/widgets/shared/widget-scale'
import { Meter } from '@tc96/primitives/meter'
import { type ReactElement, useId } from 'react'
import { ExpandableList } from '../../shared/expandable-list'
import { formatDuration, sumMinutes } from '../shared/duration'
import {
  TimeControl,
  TimeControlError,
  useTimeControl,
} from '../shared/time-control'
import { defaultTimesheetWidget3Labels } from './labels'
import { TimesheetWidget3Skeleton } from './timesheet-widget-3-skeleton'
import type { TimesheetWidget3Props } from './types'

/** Small card for the page of a task: the time it took against the estimate, a timer or a typed duration, and the days with time. */
export function TimesheetWidget3({
  days,
  error,
  estimate,
  expand,
  labels: labelsProp,
  locale: localeProp,
  onLog,
  onRetry,
  onTimerStart,
  onTimerStop,
  pending,
  startedAt = null,
  title,
  today,
  ...props
}: Readonly<TimesheetWidget3Props>): ReactElement {
  const locale = useLocaleTag(localeProp)
  const labels = { ...defaultTimesheetWidget3Labels, ...labelsProp }
  const errorId = useId()
  const total = sumMinutes(days)
  const control = useTimeControl({
    onLog,
    onStart: onTimerStart,
    onStop: (minutes) => onTimerStop?.(minutes),
    startedAt,
  })

  function nameOf(day: string): string {
    const date = parseCalendarDateKey(day)
    if (day === today) return formatRelativeDay(0, locale)
    return date ? formatDate(date, 'weekdayDay', locale ? { locale } : {}) : day
  }

  return (
    <Widget
      data-widget="timesheet-task"
      density="compact"
      error={error}
      labels={labels}
      onRetry={onRetry}
      pending={pending}
      skeleton={<TimesheetWidget3Skeleton />}
      title={title}
      {...props}
    >
      <p className="flex flex-wrap items-baseline gap-x-1.5">
        <span className={widgetValueClassName.compact}>
          {formatDuration(total)}
        </span>
        {estimate ? (
          <span className={widgetTextClassName.label}>
            {labels.ofEstimate.replace('{estimate}', formatDuration(estimate))}
          </span>
        ) : null}
      </p>
      {estimate ? (
        <Meter
          aria-label={labels.progress}
          getAriaValueText={() =>
            `${formatDuration(total)} ${labels.ofEstimate.replace('{estimate}', formatDuration(estimate))}`
          }
          max={estimate}
          value={total}
        />
      ) : null}
      <form
        className="grid gap-1.5"
        onSubmit={(event) => {
          event.preventDefault()
          control.submit()
        }}
      >
        <div className="flex items-center justify-between gap-2">
          <TimeControl
            className="min-w-0 flex-1"
            control={control}
            errorId={errorId}
            labels={labels}
          />
        </div>
        <TimeControlError control={control} id={errorId} labels={labels} />
      </form>
      {days.length ? (
        <ExpandableList
          className="border-t pt-3"
          items={days}
          visibleCount={3}
          {...expand}
        >
          {(shown) => (
            <ul className="grid gap-2 text-sm">
              {shown.map(({ day, minutes }) => (
                <li className="flex justify-between gap-3" key={day}>
                  <span className="text-muted-foreground">{nameOf(day)}</span>
                  <span className="tabular-nums">
                    {formatDuration(minutes)}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </ExpandableList>
      ) : null}
    </Widget>
  )
}
