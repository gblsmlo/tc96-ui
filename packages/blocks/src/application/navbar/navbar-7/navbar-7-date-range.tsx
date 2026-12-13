'use client'

import type { DateRange, Locale } from '@daypicker/react'
import { ptBR } from '@daypicker/react/locale'
import { CalendarBlankIcon } from '@phosphor-icons/react'
import { Button } from '@tc96/primitives/button'
import { Calendar } from '@tc96/primitives/calendar'
import { calendarDateFromDate } from '@tc96/core/helpers/calendar-date'
import { formatDate, formatDateRange } from '@tc96/core/helpers/date'
import { Popover, PopoverPopup, PopoverTrigger } from '@tc96/primitives/popover'
import { type ReactElement, useState } from 'react'
import type { Navbar7Range } from './types'

interface Navbar7DateRangeProps {
  calendarLocale?: Locale
  label: string
  locale: string
  onRangeChange: (range: Navbar7Range) => void
  placeholder: string
  range: Navbar7Range
}

const formatRange = (range: Navbar7Range, locale: string): string | null => {
  if (range.from && range.to)
    return formatDateRange(
      calendarDateFromDate(range.from),
      calendarDateFromDate(range.to),
      'date',
      { locale },
    )
  if (range.from)
    return formatDate(calendarDateFromDate(range.from), 'date', { locale })
  return null
}

/**
 * Date range picker of Navbar7: a Popover with a Calendar in range mode,
 * formatted with the block locale.
 */
export function Navbar7DateRange({
  calendarLocale = ptBR,
  label,
  locale,
  onRangeChange,
  placeholder,
  range,
}: Readonly<Navbar7DateRangeProps>): ReactElement {
  const [open, setOpen] = useState(false)
  const text = formatRange(range, locale)

  const select = (next: DateRange | undefined) => {
    const value = { from: next?.from, to: next?.to }
    onRangeChange(value)
    if (value.from && value.to && value.from.getTime() !== value.to.getTime()) {
      setOpen(false)
    }
  }

  return (
    <Popover onOpenChange={setOpen} open={open}>
      <PopoverTrigger render={<Button size="sm" variant="outline" />}>
        <CalendarBlankIcon aria-hidden="true" />
        <span className={text ? undefined : 'text-muted-foreground'}>
          {text ?? placeholder}
        </span>
      </PopoverTrigger>
      <PopoverPopup align="start" aria-label={label}>
        <Calendar
          defaultMonth={range.from}
          locale={calendarLocale}
          mode="range"
          numberOfMonths={2}
          onSelect={select}
          selected={{ from: range.from, to: range.to }}
        />
      </PopoverPopup>
    </Popover>
  )
}
