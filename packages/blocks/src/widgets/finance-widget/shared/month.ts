import {
  addCalendarDays,
  type CalendarDate,
  calendarDateKey,
  calendarDayOfWeek,
  calendarRange,
  parseCalendarDateKey,
} from '@tc96/core/helpers/calendar-date'

/** One day of the month on screen. */
export interface MonthDay {
  /** Column of the grid, from 1 to 7; only the first day sets it, the others follow. */
  column?: number
  date: CalendarDate
  /** The day as `YYYY-MM-DD`. */
  key: string
}

/** The days of a month and the week that names their columns. */
export interface MonthGrid {
  days: readonly MonthDay[]
  first: CalendarDate
  weekdays: readonly CalendarDate[]
}

/** The grid of a month written as `YYYY-MM`; `null` when it is not a month. */
export function monthGrid(
  month: string,
  weekStartsOn: 0 | 1,
): MonthGrid | null {
  const first = parseCalendarDateKey(`${month}-01`)
  if (!first) return null
  return {
    days: calendarRange(first, 'month', weekStartsOn)
      .filter((date) => date.month === first.month)
      .map((date) => ({
        column:
          date.day === 1
            ? ((calendarDayOfWeek(date) - weekStartsOn + 7) % 7) + 1
            : undefined,
        date,
        key: calendarDateKey(date),
      })),
    first,
    weekdays: calendarRange(first, 'week', weekStartsOn),
  }
}

/** The month before and the one after, as `YYYY-MM`. */
export function monthsBeside({ days, first }: MonthGrid) {
  const monthAt = (offset: number) =>
    calendarDateKey(addCalendarDays(first, offset)).slice(0, 7)
  return { next: monthAt(days.length), previous: monthAt(-1) }
}
