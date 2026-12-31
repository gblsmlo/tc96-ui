'use client'

import { useLocaleFormat } from '@tc96/primitives/lib/locale'
import {
  type AmountFormatOptions,
  formatAmount,
} from '@tc96/core/helpers/format'
import { ChartLegend } from '@tc96/patterns/charts/chart-legend'
import { Amount } from '@tc96/patterns/widgets/shared/amount'
import { Widget } from '@tc96/patterns/widgets/shared/widget'
import { widgetValueClassName } from '@tc96/patterns/widgets/shared/widget-scale'
import { cn } from '@tc96/utils'
import { type ReactElement, useId } from 'react'
import { monthGrid } from '../shared/month'
import {
  MonthName,
  MonthNav,
  MonthSkeleton,
  MonthTitle,
  MonthWeekdays,
} from '../shared/month-parts'
import { FinanceWidget19Day } from './finance-widget-19-day'
import { defaultFinanceWidget19Labels } from './labels'
import type { FinanceWidget19Bill, FinanceWidget19Props } from './types'

/** Card with the bills of a month on the days they are paid, tied by color to a legend of categories. */
export function FinanceWidget19({
  bills,
  categories,
  className,
  display = 'bills',
  error,
  format: formatProp,
  labels: labelsProp,
  month,
  onMonthChange,
  onRetry,
  pending,
  showTotal = true,
  title,
  weekStartsOn = 0,
  ...props
}: Readonly<FinanceWidget19Props>): ReactElement {
  const format = useLocaleFormat(formatProp)
  const labels = { ...defaultFinanceWidget19Labels, ...labelsProp }
  const titleId = useId()

  const dateOptions = { locale: format.locale }
  const amountFormat: AmountFormatOptions = {
    maximumFractionDigits: 0,
    ...format,
  }

  const grid = monthGrid(month, weekStartsOn)
  const monthBills = grid
    ? bills.filter((bill) => bill.date.startsWith(`${month}-`))
    : []
  const total = monthBills.reduce((sum, bill) => sum + bill.amount, 0)
  const colored = categories.map((category, index) => ({
    ...category,
    color: category.color ?? `var(--chart-${(index % 5) + 1})`,
  }))
  const categoryById = new Map(
    colored.map((category) => [category.id, category]),
  )
  const categoryOf = ({ categoryId }: FinanceWidget19Bill) =>
    categoryById.get(categoryId) ?? {
      color: 'var(--muted-foreground)',
      id: categoryId,
      label: '',
    }
  const used = new Set(monthBills.map((bill) => bill.categoryId))
  const hasTotal = showTotal && monthBills.length > 0 && !pending && !error

  return (
    <Widget
      action={
        grid && onMonthChange ? (
          <MonthNav grid={grid} labels={labels} onMonthChange={onMonthChange} />
        ) : undefined
      }
      aria-labelledby={titleId}
      className={cn('@container', className)}
      data-widget="bill-calendar"
      description={
        grid ? <MonthName dateOptions={dateOptions} grid={grid} /> : undefined
      }
      empty={monthBills.length ? undefined : labels.empty}
      error={error}
      labels={labels}
      onRetry={onRetry}
      pending={pending}
      skeleton={
        <MonthSkeleton dayClassName="h-10 @2xl:h-20" showAmount={showTotal} />
      }
      title={
        <MonthTitle
          amount={hasTotal ? total : undefined}
          format={amountFormat}
          id={titleId}
          label={labels.total}
        >
          {title}
        </MonthTitle>
      }
      {...props}
    >
      {showTotal ? (
        <div className="@2xl:hidden" data-slot="month-total">
          <Amount
            className={widgetValueClassName.comfortable}
            format={amountFormat}
            label={labels.total}
            value={total}
          />
        </div>
      ) : null}
      {grid ? (
        <div className="grid grid-cols-1 gap-1">
          <MonthWeekdays dateOptions={dateOptions} grid={grid} />
          <ol className="grid grid-cols-7 gap-1">
            {grid.days.map(({ column, date, key }) => {
              const dayBills = monthBills.filter((bill) => bill.date === key)
              return (
                <li
                  className="min-w-0"
                  data-date={key}
                  key={key}
                  style={{ gridColumnStart: column }}
                >
                  {dayBills.length ? (
                    <FinanceWidget19Day
                      bills={dayBills}
                      categoryOf={categoryOf}
                      date={date}
                      dateOptions={dateOptions}
                      display={display}
                      written={(amount) => formatAmount(amount, amountFormat)}
                    />
                  ) : (
                    <span className="flex h-10 @2xl:h-20 items-center @2xl:items-start justify-center @2xl:justify-start rounded-lg bg-muted @2xl:px-2 @2xl:py-1.5 text-muted-foreground text-xs tabular-nums">
                      {date.day}
                    </span>
                  )}
                </li>
              )
            })}
          </ol>
        </div>
      ) : null}
      <ChartLegend
        aria-label={labels.categories}
        className="justify-center"
        items={colored.filter(({ id }) => used.has(id))}
      />
    </Widget>
  )
}
