'use client'

import { useLocaleFormat } from '@tc96/primitives/lib/locale'
import { CaretLeftIcon, CaretRightIcon } from '@phosphor-icons/react'
import { calendarDateKey } from '@tc96/core/helpers/calendar-date'
import { type DateFormatOptions, formatDate } from '@tc96/core/helpers/date'
import type { AmountFormatOptions } from '@tc96/core/helpers/format'
import { Amount } from '@tc96/patterns/widgets/shared/amount'
import { widgetTextClassName } from '@tc96/patterns/widgets/shared/widget-scale'
import { Button } from '@tc96/primitives/button'
import { Skeleton } from '@tc96/primitives/skeleton'
import { cn } from '@tc96/utils'
import type { ReactElement, ReactNode } from 'react'
import { type MonthGrid, monthsBeside } from './month'

export interface MonthNavLabels {
  nextMonth: string
  previousMonth: string
}

export function MonthNav({
  grid,
  labels,
  onMonthChange,
}: Readonly<{
  grid: MonthGrid
  labels: MonthNavLabels
  onMonthChange: (month: string) => void
}>): ReactElement {
  const { next, previous } = monthsBeside(grid)
  return (
    <>
      <Button
        aria-label={labels.previousMonth}
        onClick={() => onMonthChange(previous)}
        size="icon-sm"
        variant="ghost"
      >
        <CaretLeftIcon aria-hidden="true" />
      </Button>
      <Button
        aria-label={labels.nextMonth}
        onClick={() => onMonthChange(next)}
        size="icon-sm"
        variant="ghost"
      >
        <CaretRightIcon aria-hidden="true" />
      </Button>
    </>
  )
}

export function MonthName({
  dateOptions,
  grid,
}: Readonly<{ dateOptions: DateFormatOptions; grid: MonthGrid }>) {
  return (
    <span aria-live="polite">
      {formatDate(grid.first, 'monthLong', dateOptions)}
    </span>
  )
}

export function MonthTitle({
  amount,
  children,
  format: formatProp,
  id,
  label,
}: Readonly<{
  amount?: number
  children: ReactNode
  format: AmountFormatOptions
  id: string
  label: ReactNode
}>) {
  const format = useLocaleFormat(formatProp)
  return (
    <span className="flex flex-wrap items-baseline gap-x-2">
      <span id={id}>{children}</span>
      {amount === undefined ? null : (
        <span className="hidden @2xl:inline" data-slot="title-result">
          <span className="sr-only">{label} </span>
          <Amount
            className={cn(
              widgetTextClassName.statValue,
              amount < 0 && 'text-destructive-foreground',
            )}
            format={format}
            value={amount}
          />
        </span>
      )}
    </span>
  )
}

export function MonthWeekdays({
  dateOptions,
  grid,
}: Readonly<{ dateOptions: DateFormatOptions; grid: MonthGrid }>) {
  return (
    <div
      aria-hidden="true"
      className="grid grid-cols-7 gap-1 text-center text-muted-foreground text-xs"
    >
      {grid.weekdays.map((date) => (
        <span className="truncate" key={calendarDateKey(date)}>
          {formatDate(date, 'weekday', dateOptions)}
        </span>
      ))}
    </div>
  )
}

const skeletonDays = Array.from({ length: 35 }, (_, index) => `day-${index}`)

export function MonthSkeleton({
  dayClassName,
  showAmount,
}: Readonly<{
  dayClassName: string
  showAmount: boolean
}>) {
  return (
    <div className="grid gap-5">
      {showAmount ? (
        <Skeleton className="@2xl:hidden h-11 w-40 max-w-full" />
      ) : null}
      <div className="grid grid-cols-7 gap-1">
        {skeletonDays.map((id) => (
          <Skeleton className={dayClassName} key={id} />
        ))}
      </div>
    </div>
  )
}
