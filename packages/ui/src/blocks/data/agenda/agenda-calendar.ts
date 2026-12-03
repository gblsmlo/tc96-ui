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
import type { AgendaEntry, AgendaPeriod, AgendaWindow } from './types'

export function agendaTodayKey(now: Date, timeZone: string): string {
  return calendarDateKey(toZonedDateTime(now, timeZone).date)
}

export function agendaRange(
  anchor: CalendarDate,
  period: AgendaPeriod,
  weekStartsOn: 0 | 1,
): CalendarDate[] {
  return calendarRange(anchor, period, weekStartsOn)
}

export function agendaWindow(
  anchor: string,
  period: AgendaPeriod,
  timeZone: string,
  weekStartsOn: 0 | 1 = 1,
): AgendaWindow {
  const date = parseCalendarDateKey(anchor)
  if (!date) throw new RangeError(`Invalid calendar date: ${anchor}`)
  const days = agendaRange(date, period, weekStartsOn)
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

export function shiftAgendaAnchor(
  anchor: CalendarDate,
  period: AgendaPeriod,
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

export interface AgendaFormatters {
  dayKeyOf: (instant: string) => string
  dayLabel: (date: CalendarDate) => string
  periodTitle: (anchor: CalendarDate, period: AgendaPeriod) => string
  time: (instant: string) => string
  when: (entry: AgendaEntry, allDayLabel: string) => string[]
}

export function createAgendaFormatters(
  locale: string,
  timeZone: string,
  weekStartsOn: 0 | 1,
): AgendaFormatters {
  const zoned = { locale, timeZone }

  return {
    dayKeyOf: (instant) => agendaTodayKey(new Date(instant), timeZone),
    dayLabel: (date) => formatDate(date, 'dayFull', { locale }),
    periodTitle: (anchor, period) => {
      if (period === 'day') return formatDate(anchor, 'day', { locale })
      if (period === 'month') return formatDate(anchor, 'monthLong', { locale })
      const days = agendaRange(anchor, 'week', weekStartsOn)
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
