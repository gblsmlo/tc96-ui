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
import { Text } from '@tc96/primitives/text'
import { cn } from '@tc96/utils'
import { type ReactElement, useId } from 'react'
import { monthGrid } from '../shared/month'
import {
  MonthHeading,
  MonthSkeleton,
  MonthWeekdays,
} from '../shared/month-parts'
import { FinanceWidget19Day, transactionColor } from './finance-widget-19-day'
import { defaultFinanceWidget19Labels } from './labels'
import type { FinanceWidget19Bill, FinanceWidget19Props } from './types'

/** Card with the bills of a month on the days they are paid, tied by color to a legend of categories. */
export function FinanceWidget19({
  bills,
  categories,
  className,
  display = 'bills',
  error,
  filter,
  format: formatProp,
  labels: labelsProp,
  month,
  onMonthChange,
  onRetry,
  pending,
  showTotal = true,
  title,
  transactions = [],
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
  const monthTransactions = grid
    ? transactions.filter(({ date }) => date.startsWith(`${month}-`))
    : []
  const hasEntries = monthBills.length > 0 || monthTransactions.length > 0
  const total = [...monthBills, ...monthTransactions].reduce(
    (sum, { amount }) => sum + amount,
    0,
  )
  const colored = categories.map((category, index) => ({
    ...category,
    color: category.color ?? `var(--chart-${(index % 5) + 1})`,
  }))
  const categoryById = new Map(
    colored.map((category) => [category.id, category]),
  )
  const categoryOf = ({
    categoryId,
  }: Pick<FinanceWidget19Bill, 'categoryId'>) =>
    categoryById.get(categoryId) ?? {
      color: 'var(--muted-foreground)',
      id: categoryId,
      label: '',
    }
  const used = new Set(monthBills.map((bill) => bill.categoryId))
  const hasTotal = showTotal && hasEntries && !pending && !error

  return (
    <Widget
      action={filter}
      aria-labelledby={titleId}
      className={cn('@container', className)}
      data-widget="bill-calendar"
      empty={grid ? undefined : labels.empty}
      error={error}
      labels={labels}
      onRetry={onRetry}
      pending={pending}
      skeleton={
        <MonthSkeleton dayClassName="h-10 @2xl:h-20" showAmount={showTotal} />
      }
      title={
        grid ? (
          <MonthHeading
            amount={hasTotal ? total : undefined}
            dateOptions={dateOptions}
            format={amountFormat}
            grid={grid}
            id={titleId}
            label={labels.total}
            labels={labels}
            onMonthChange={onMonthChange}
            title={title}
          />
        ) : (
          <span id={titleId}>{title}</span>
        )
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
              const dayTransactions = monthTransactions.filter(
                (transaction) => transaction.date === key,
              )
              return (
                <li
                  className="min-w-0"
                  data-date={key}
                  key={key}
                  style={{ gridColumnStart: column }}
                >
                  {dayBills.length || dayTransactions.length ? (
                    <FinanceWidget19Day
                      bills={dayBills}
                      categoryOf={categoryOf}
                      date={date}
                      dateOptions={dateOptions}
                      display={display}
                      transactions={dayTransactions}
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
      {hasEntries ? (
        <ChartLegend
          aria-label={labels.categories}
          className="justify-center"
          items={[
            ...colored.filter(({ id }) => used.has(id)),
            ...(monthTransactions.length
              ? [
                  {
                    color: transactionColor,
                    id: 'transactions',
                    label: labels.transactions,
                  },
                ]
              : []),
          ]}
        />
      ) : (
        <Text align="center" foreground="muted" render={<p />} size="sm">
          {labels.empty}
        </Text>
      )}
    </Widget>
  )
}
