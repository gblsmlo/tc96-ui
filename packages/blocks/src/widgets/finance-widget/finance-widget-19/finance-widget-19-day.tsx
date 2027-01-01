'use client'

import type { CalendarDate } from '@tc96/core/helpers/calendar-date'
import { type DateFormatOptions, formatDate } from '@tc96/core/helpers/date'
import {
  Popover,
  PopoverPopup,
  PopoverTitle,
  PopoverTrigger,
} from '@tc96/primitives/popover'
import { cn } from '@tc96/utils'
import type {
  FinanceWidget19Bill,
  FinanceWidget19Category,
  FinanceWidget19Display,
  FinanceWidget19Transaction,
} from './types'

const visibleBills = 2

export const transactionColor = 'var(--foreground)'

function CategoryDot({ color }: Readonly<{ color: string }>) {
  return (
    <span
      aria-hidden="true"
      className="size-1.5 shrink-0 rounded-full"
      data-slot="category-dot"
      style={{ backgroundColor: color }}
    />
  )
}

export function FinanceWidget19Day({
  bills,
  categoryOf,
  date,
  dateOptions,
  display,
  transactions,
  written,
}: Readonly<{
  bills: readonly FinanceWidget19Bill[]
  categoryOf: (
    entry: Pick<FinanceWidget19Bill, 'categoryId'>,
  ) => Required<FinanceWidget19Category>
  date: CalendarDate
  dateOptions: DateFormatOptions
  display: FinanceWidget19Display
  transactions: readonly FinanceWidget19Transaction[]
  written: (amount: number) => string
}>) {
  const fullDate = formatDate(date, 'dayFull', dateOptions)
  const entries = [
    ...bills.map((bill) => ({ ...bill, color: categoryOf(bill).color })),
    ...transactions.map((transaction) => ({
      ...transaction,
      color: transactionColor,
    })),
  ]
  const total = written(entries.reduce((sum, { amount }) => sum + amount, 0))
  const names = entries.map(({ name }) => name).join(', ')
  const colors = [...new Set(entries.map(({ color }) => color))]
  const listed =
    bills.length > visibleBills ? bills.slice(0, visibleBills - 1) : bills
  const hidden = bills.length - listed.length

  return (
    <Popover>
      <PopoverTrigger
        aria-label={`${fullDate}: ${names}, ${total}`}
        className="flex h-10 @2xl:h-20 w-full min-w-0 cursor-pointer flex-col items-center @2xl:items-stretch justify-center @2xl:justify-start gap-1 rounded-lg bg-muted @2xl:px-2 @2xl:py-1.5 text-xs tabular-nums outline-none hover:bg-input/64 focus-visible:ring-2 focus-visible:ring-ring"
        closeDelay={80}
        delay={80}
        openOnHover
      >
        <span className="flex min-w-0 items-baseline justify-between gap-1">
          <span className="flex items-center gap-1 font-medium">
            {date.day}
            {transactions.length && display === 'bills' ? (
              <span
                className="hidden @2xl:inline-flex"
                data-slot="day-transactions"
              >
                <CategoryDot color={transactionColor} />
              </span>
            ) : null}
          </span>
          <span className="hidden @2xl:inline truncate text-muted-foreground">
            {total}
          </span>
        </span>
        <span
          className={cn(
            'flex flex-wrap items-center justify-center @2xl:justify-start gap-0.5 @2xl:gap-1',
            display === 'bills' && '@2xl:hidden',
          )}
          data-slot="day-dots"
        >
          {colors.map((color) => (
            <CategoryDot color={color} key={color} />
          ))}
        </span>
        {display === 'bills' ? (
          <span
            className="hidden @2xl:grid grid-cols-1 gap-0.5 text-start"
            data-slot="day-bills"
          >
            {listed.map((bill) => {
              const { color } = categoryOf(bill)
              return (
                <span
                  className="flex h-5 min-w-0 items-center gap-1.5 rounded-sm px-1.5"
                  key={bill.id}
                  style={{
                    backgroundColor: `color-mix(in oklab, ${color} 20%, transparent)`,
                  }}
                >
                  <CategoryDot color={color} />
                  <span className="truncate">{bill.name}</span>
                </span>
              )
            })}
            {hidden ? (
              <span className="h-5 px-1.5 text-muted-foreground leading-5">
                +{hidden}
              </span>
            ) : null}
          </span>
        ) : null}
      </PopoverTrigger>
      <PopoverPopup className="w-64" side="top">
        <div className="grid grid-cols-1 gap-3">
          <PopoverTitle className="text-sm">{fullDate}</PopoverTitle>
          <ul className="grid grid-cols-1 gap-2.5">
            {entries.map((entry) => (
              <li
                className="grid grid-cols-[auto_1fr_auto] items-center gap-x-2 text-sm"
                key={entry.id}
              >
                <CategoryDot color={entry.color} />
                <span className="truncate">{entry.name}</span>
                <span className="font-medium tabular-nums">
                  {written(entry.amount)}
                </span>
                <span className="col-start-2 text-muted-foreground text-xs">
                  {categoryOf(entry).label}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </PopoverPopup>
    </Popover>
  )
}
