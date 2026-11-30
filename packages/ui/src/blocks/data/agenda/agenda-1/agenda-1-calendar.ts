import {
  addCalendarDays,
  type CalendarDate,
  calendarDateKey,
  calendarRange,
  parseCalendarDateKey,
} from '@tc96/ui/helpers/calendar-date'
import { formatDate, formatDateRange } from '@tc96/ui/helpers/date'
import {
  fromZonedDateTime,
  toZonedDateTime,
} from '@tc96/ui/helpers/zoned-date-time'
import type { Agenda1Entry, Agenda1Period, Agenda1Window } from './types'

export function agenda1TodayKey(now: Date, timeZone: string): string {
  return calendarDateKey(toZonedDateTime(now, timeZone).date)
}

export function agenda1Range(
  anchor: CalendarDate,
  period: Agenda1Period,
  weekStartsOn: 0 | 1,
): CalendarDate[] {
  return calendarRange(anchor, period, weekStartsOn)
}

export function agenda1Window(
  anchor: string,
  period: Agenda1Period,
  timeZone: string,
  weekStartsOn: 0 | 1 = 1,
): Agenda1Window {
  const date = parseCalendarDateKey(anchor)
  if (!date) throw new RangeError(`Invalid calendar date: ${anchor}`)
  const days = agenda1Range(date, period, weekStartsOn)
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

export function shiftAgenda1Anchor(
  anchor: CalendarDate,
  period: Agenda1Period,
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

export interface Agenda1Formatters {
  dayKeyOf: (instant: string) => string
  dayLabel: (date: CalendarDate) => string
  periodTitle: (anchor: CalendarDate, period: Agenda1Period) => string
  time: (instant: string) => string
  when: (entry: Agenda1Entry, allDayLabel: string) => string[]
}

export function createAgenda1Formatters(
  locale: string,
  timeZone: string,
  weekStartsOn: 0 | 1,
): Agenda1Formatters {
  const zoned = { locale, timeZone }

  return {
    dayKeyOf: (instant) => agenda1TodayKey(new Date(instant), timeZone),
    dayLabel: (date) => formatDate(date, 'dayFull', { locale }),
    periodTitle: (anchor, period) => {
      if (period === 'day') return formatDate(anchor, 'day', { locale })
      if (period === 'month') return formatDate(anchor, 'monthLong', { locale })
      const days = agenda1Range(anchor, 'week', weekStartsOn)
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
