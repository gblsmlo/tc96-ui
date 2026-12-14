import {
  addCalendarDays,
  type CalendarDate,
  calendarDateKey,
  calendarRange,
  parseCalendarDateKey,
} from '@tc96/core/helpers/calendar-date'
import { formatDate, formatDateRange } from '@tc96/core/helpers/date'
import {
  fromZonedDateTime,
  toZonedDateTime,
} from '@tc96/core/helpers/zoned-date-time'
import type {
  CalendarFormatters,
  CalendarPeriod,
  CalendarWindow,
} from '../types'

export function calendarTodayKey(now: Date, timeZone: string): string {
  return calendarDateKey(toZonedDateTime(now, timeZone).date)
}

export function calendarPeriodRange(
  anchor: CalendarDate,
  period: CalendarPeriod,
  weekStartsOn: 0 | 1,
): CalendarDate[] {
  return calendarRange(anchor, period, weekStartsOn)
}

export function calendarWindow(
  anchor: string,
  period: CalendarPeriod,
  timeZone: string,
  weekStartsOn: 0 | 1 = 1,
): CalendarWindow {
  const date = parseCalendarDateKey(anchor)
  if (!date) throw new RangeError(`Invalid calendar date: ${anchor}`)
  const days = calendarPeriodRange(date, period, weekStartsOn)
  const first = days[0] ?? date
  const last = days[days.length - 1] ?? date
  return {
    from: fromZonedDateTime(
      { date: first, minutes: 0 },
      timeZone,
    ).toISOString(),
    to: fromZonedDateTime(
      { date: addCalendarDays(last, 1), minutes: 0 },
      timeZone,
    ).toISOString(),
  }
}

export function shiftCalendarAnchor(
  anchor: CalendarDate,
  period: CalendarPeriod,
  direction: -1 | 1,
): CalendarDate {
  if (period === 'day') return addCalendarDays(anchor, direction)
  if (period === 'week') return addCalendarDays(anchor, 7 * direction)
  const month = anchor.month + direction
  return {
    day: 1,
    month: ((month + 11) % 12) + 1,
    year: anchor.year + Math.floor((month - 1) / 12),
  }
}

export function createCalendarFormatters(
  locale: string,
  timeZone: string,
  weekStartsOn: 0 | 1,
): CalendarFormatters {
  const zoned = { locale, timeZone }

  return {
    dayKeyOf: (instant) => calendarTodayKey(new Date(instant), timeZone),
    dayLabel: (date) => formatDate(date, 'dayFull', { locale }),
    periodTitle: (anchor, period) => {
      if (period === 'day') return formatDate(anchor, 'day', { locale })
      if (period === 'month') return formatDate(anchor, 'monthLong', { locale })
      const days = calendarPeriodRange(anchor, 'week', weekStartsOn)
      const first = days[0] ?? anchor
      const last = days[days.length - 1] ?? anchor
      return formatDateRange(
        first,
        last,
        first.year === last.year ? 'day' : 'date',
        { locale },
      )
    },
    time: (instant) => formatDate(new Date(instant), 'time', zoned),
    when: (entry, allDayLabel) => {
      const start = new Date(entry.start)
      const end = entry.end ? new Date(entry.end) : null
      if (entry.allDay) {
        const lastDay =
          end && end.getTime() > start.getTime()
            ? new Date(end.getTime() - 1)
            : start
        return [
          formatDateRange(start, lastDay, 'weekdayDay', zoned),
          allDayLabel,
        ]
      }
      return [
        end
          ? formatDateRange(start, end, 'dayTime', zoned)
          : formatDate(start, 'dayTime', zoned),
      ]
    },
  }
}
