import {
  addCalendarDays,
  type CalendarDate,
  calendarDateKey,
  calendarDayOfWeek,
  calendarRange,
  parseCalendarDateKey,
} from '@tc96/core/helpers/calendar-date'

export interface MonthDay {
  column?: number
  date: CalendarDate
  key: string
}

export interface MonthGrid {
  days: readonly MonthDay[]
  first: CalendarDate
  weekdays: readonly CalendarDate[]
}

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

export function monthsBeside({ days, first }: MonthGrid) {
  const monthAt = (offset: number) =>
    calendarDateKey(addCalendarDays(first, offset)).slice(0, 7)
  return { next: monthAt(days.length), previous: monthAt(-1) }
}
