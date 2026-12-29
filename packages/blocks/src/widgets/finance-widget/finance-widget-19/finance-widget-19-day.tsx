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
} from './types'

/** Bills a wide day has room for; past it, the last line counts the others. */
const visibleBills = 2

/** Dot of the color of a category. */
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

/** A day with bills: a button that opens them on hover, tap or Enter. */
export function FinanceWidget19Day({
  bills,
  categoryOf,
  date,
  dateOptions,
  display,
  written,
}: Readonly<{
  /** Bills of the day; at least one. */
  bills: readonly FinanceWidget19Bill[]
  /** The category of a bill, always with a color. */
  categoryOf: (bill: FinanceWidget19Bill) => Required<FinanceWidget19Category>
  date: CalendarDate
  dateOptions: DateFormatOptions
  display: FinanceWidget19Display
  /** Writes an amount. */
  written: (amount: number) => string
}>) {
  const fullDate = formatDate(date, 'dayFull', dateOptions)
  const total = written(bills.reduce((sum, bill) => sum + bill.amount, 0))
  const names = bills.map((bill) => bill.name).join(', ')
  const colors = [...new Set(bills.map((bill) => categoryOf(bill).color))]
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
          <span className="font-medium">{date.day}</span>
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
            {bills.map((bill) => {
              const category = categoryOf(bill)
              return (
                <li
                  className="grid grid-cols-[auto_1fr_auto] items-center gap-x-2 text-sm"
                  key={bill.id}
                >
                  <CategoryDot color={category.color} />
                  <span className="truncate">{bill.name}</span>
                  <span className="font-medium tabular-nums">
                    {written(bill.amount)}
                  </span>
                  <span className="col-start-2 text-muted-foreground text-xs">
                    {category.label}
                  </span>
                </li>
              )
            })}
          </ul>
        </div>
      </PopoverPopup>
    </Popover>
  )
}
