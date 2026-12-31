'use client'

import { useLocaleTag } from '@tc96/primitives/lib/locale'
import { CaretLeftIcon, CaretRightIcon } from '@phosphor-icons/react'
import {
  addCalendarDays,
  calendarDateKey,
} from '@tc96/core/helpers/calendar-date'
import { formatDateRange } from '@tc96/core/helpers/date'
import { StatusBadge } from '@tc96/patterns/status-badge/components/status-badge'
import { Button } from '@tc96/primitives/button'
import type { ReactElement } from 'react'
import type { TimesheetWeekLabels, TimesheetWeekProps } from './types'
import type { TimesheetDay } from './week'

/** The days on screen, between the arrows that change the week. */
export function WeekNav({
  days,
  labels,
  locale: localeProp,
  onWeekChange,
}: Readonly<{
  days: readonly TimesheetDay[]
  labels: TimesheetWeekLabels
  locale: string | undefined
  onWeekChange: TimesheetWeekProps['onWeekChange']
}>): ReactElement | null {
  const locale = useLocaleTag(localeProp)
  const first = days[0]
  const last = days.at(-1)
  if (!first || !last) return null
  const move = (by: number) =>
    onWeekChange?.(calendarDateKey(addCalendarDays(first.date, by)))

  return (
    <div className="flex items-center gap-0.5">
      {onWeekChange ? (
        <Button
          aria-label={labels.previousWeek}
          onClick={() => move(-7)}
          size="icon-sm"
          variant="ghost"
        >
          <CaretLeftIcon aria-hidden="true" />
        </Button>
      ) : null}
      <span className="whitespace-nowrap text-muted-foreground text-sm tabular-nums">
        {formatDateRange(
          first.date,
          last.date,
          'day',
          locale ? { locale } : {},
        )}
      </span>
      {onWeekChange ? (
        <Button
          aria-label={labels.nextWeek}
          onClick={() => move(7)}
          size="icon-sm"
          variant="ghost"
        >
          <CaretRightIcon aria-hidden="true" />
        </Button>
      ) : null}
    </div>
  )
}

/** The button that sends the week or, once it is sent, its state and the button that opens it again. */
export function WeekSubmit({
  disabled,
  labels,
  onWeekReopen,
  onWeekSubmit,
  submitted,
  variant,
}: Readonly<{
  disabled: boolean
  labels: TimesheetWeekLabels
  onWeekReopen: TimesheetWeekProps['onWeekReopen']
  onWeekSubmit: TimesheetWeekProps['onWeekSubmit']
  submitted: boolean
  variant: 'default' | 'outline'
}>): ReactElement | null {
  if (submitted)
    return (
      <div className="flex items-center gap-2">
        <StatusBadge status="success">{labels.submitted}</StatusBadge>
        {onWeekReopen ? (
          <Button onClick={onWeekReopen} variant="ghost">
            {labels.reopen}
          </Button>
        ) : null}
      </div>
    )
  return onWeekSubmit ? (
    <Button disabled={disabled} onClick={onWeekSubmit} variant={variant}>
      {labels.submit}
    </Button>
  ) : null
}
