'use client'

import { parseCalendarDateKey } from '@tc96/core/helpers/calendar-date'
import { formatDate } from '@tc96/core/helpers/date'
import {
  type AmountFormatOptions,
  formatAmount,
} from '@tc96/core/helpers/format'
import { Amount } from '@tc96/patterns/widgets/shared/amount'
import { Widget } from '@tc96/patterns/widgets/shared/widget'
import { widgetValueClassName } from '@tc96/patterns/widgets/shared/widget-scale'
import { ToggleGroup, ToggleGroupItem } from '@tc96/primitives/toggle-group'
import { cn } from '@tc96/utils'
import { type ReactElement, useId, useState } from 'react'
import { monthGrid } from '../shared/month'
import {
  MonthName,
  MonthNav,
  MonthSkeleton,
  MonthTitle,
  MonthWeekdays,
} from '../shared/month-parts'
import { defaultFinanceWidget18Labels } from './labels'
import type { FinanceWidget18Props } from './types'

type DayTone = 'negative' | 'neutral' | 'positive'

const dayToneClassName: Record<DayTone, string> = {
  negative:
    'bg-destructive/8 text-[color-mix(in_srgb,var(--destructive-foreground)_60%,var(--foreground))] dark:bg-destructive/16',
  neutral: 'bg-muted text-foreground',
  positive:
    'bg-success/8 text-[color-mix(in_srgb,var(--success-foreground)_60%,var(--foreground))] dark:bg-success/16',
}

const daySign: Record<DayTone, string> = {
  negative: '−',
  neutral: '0',
  positive: '+',
}

function dayTone(amount: number): DayTone {
  if (amount < 0) return 'negative'
  return amount > 0 ? 'positive' : 'neutral'
}

/** Card with a month as a grid of days, each marked as positive or negative. A wide card writes the amount in every day and the result of the month beside the title; a narrow one shows the amount of the day a person picks. */
export function FinanceWidget18({
  className,
  days,
  error,
  format,
  labels: labelsProp,
  month,
  onMonthChange,
  onRetry,
  pending,
  showNet = true,
  title,
  weekStartsOn = 0,
  ...props
}: Readonly<FinanceWidget18Props>): ReactElement {
  const labels = { ...defaultFinanceWidget18Labels, ...labelsProp }
  const titleId = useId()
  const [picked, setPicked] = useState<string | null>(null)

  const dateOptions = format?.locale ? { locale: format.locale } : {}
  const amountFormat: AmountFormatOptions = {
    maximumFractionDigits: 0,
    ...format,
  }
  const signedFormat: AmountFormatOptions = {
    signDisplay: 'exceptZero',
    ...amountFormat,
  }

  const grid = monthGrid(month, weekStartsOn)
  const amounts = new Map(
    days
      .filter(({ date }) => date.startsWith(`${month}-`))
      .map(({ amount, date }) => [date, amount]),
  )
  const net = [...amounts.values()].reduce((sum, amount) => sum + amount, 0)
  const pickedDate = picked === null ? null : parseCalendarDateKey(picked)
  const pickedAmount = picked === null ? undefined : amounts.get(picked)
  const pickedDay =
    pickedDate && pickedAmount !== undefined
      ? { amount: pickedAmount, date: pickedDate }
      : null

  const hasDays = grid !== null && amounts.size > 0

  return (
    <Widget
      action={
        grid && onMonthChange ? (
          <MonthNav grid={grid} labels={labels} onMonthChange={onMonthChange} />
        ) : undefined
      }
      aria-labelledby={titleId}
      className={cn('@container', className)}
      data-widget="day-results"
      description={
        grid ? <MonthName dateOptions={dateOptions} grid={grid} /> : undefined
      }
      empty={hasDays ? undefined : labels.empty}
      error={error}
      labels={labels}
      onRetry={onRetry}
      pending={pending}
      skeleton={
        <MonthSkeleton dayClassName="h-10 @2xl:h-16" showAmount={showNet} />
      }
      title={
        <MonthTitle
          amount={showNet && hasDays && !pending && !error ? net : undefined}
          format={amountFormat}
          id={titleId}
          label={labels.net}
        >
          {title}
        </MonthTitle>
      }
      {...props}
    >
      <div className="grid grid-cols-1 gap-5">
        {showNet && !pickedDay ? (
          <div className="@2xl:hidden" data-slot="month-result">
            <Amount
              className={cn(
                widgetValueClassName.comfortable,
                net < 0 && 'text-destructive-foreground',
              )}
              format={amountFormat}
              label={labels.net}
              value={net}
            />
          </div>
        ) : null}
        {pickedDay ? (
          <div
            // Below the days when nothing was on top, so picking one never moves the grid.
            className={cn('@2xl:hidden', !showNet && 'order-last')}
            data-slot="day-result"
          >
            <Amount
              className={cn(
                widgetValueClassName.comfortable,
                pickedDay.amount < 0 && 'text-destructive-foreground',
              )}
              format={signedFormat}
              label={formatDate(pickedDay.date, 'day', dateOptions)}
              value={pickedDay.amount}
            />
          </div>
        ) : null}
        <div className="grid grid-cols-1 gap-1">
          {grid ? (
            <MonthWeekdays dateOptions={dateOptions} grid={grid} />
          ) : null}
          <ToggleGroup
            aria-label={labels.days}
            className="block w-full"
            onValueChange={([key]) => setPicked(key ?? null)}
            value={pickedDay && picked ? [picked] : []}
          >
            <ol className="grid grid-cols-7 gap-1">
              {grid?.days.map(({ column, date, key }) => {
                const amount = amounts.get(key)

                if (amount === undefined)
                  return (
                    <li
                      className="flex h-10 @2xl:h-16 items-center @2xl:items-start justify-center @2xl:justify-start rounded-lg bg-muted @2xl:px-2 @2xl:py-1.5 text-muted-foreground text-xs tabular-nums"
                      data-date={key}
                      key={key}
                      style={{ gridColumnStart: column }}
                    >
                      {date.day}
                    </li>
                  )

                const tone = dayTone(amount)
                const written = formatAmount(amount, signedFormat)
                const fullDate = formatDate(date, 'dayFull', dateOptions)

                return (
                  <li
                    className="min-w-0"
                    data-date={key}
                    data-tone={tone}
                    key={key}
                    style={{ gridColumnStart: column }}
                  >
                    <ToggleGroupItem
                      aria-label={`${fullDate}: ${written}`}
                      className="flex @2xl:hidden h-10 w-full min-w-0 p-0 sm:h-10 sm:min-w-0"
                      value={key}
                    >
                      <span
                        className={cn(
                          'flex size-full flex-col items-center justify-center rounded-lg text-xs tabular-nums leading-4',
                          dayToneClassName[tone],
                          pickedDay && picked === key && 'ring-2 ring-current',
                        )}
                      >
                        <span>{date.day}</span>
                        <span className="leading-3">{daySign[tone]}</span>
                      </span>
                    </ToggleGroupItem>
                    <div
                      className={cn(
                        'hidden @2xl:flex h-16 flex-col justify-between rounded-lg px-2 py-1.5 text-xs tabular-nums',
                        dayToneClassName[tone],
                      )}
                      data-slot="day-amount"
                    >
                      <span aria-hidden="true">{date.day}</span>
                      <span className="sr-only">{fullDate}: </span>
                      <span className="truncate text-end font-medium">
                        {written}
                      </span>
                    </div>
                  </li>
                )
              })}
            </ol>
          </ToggleGroup>
        </div>
      </div>
    </Widget>
  )
}
