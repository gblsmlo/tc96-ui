import {
  addCalendarDays,
  calendarDateKey,
  compareCalendarDates,
  parseCalendarDateKey,
} from '@tc96/core/helpers/calendar-date'
import {
  type DateFormat,
  formatDate,
  formatDateRange,
} from '@tc96/core/helpers/date'
import type { RecordDialogLegal2CountedDates } from './types'

export type DeadlineDayState =
  'counted' | 'fatal' | 'internal' | 'published' | 'skipped'

const LISTED_DATES = 3

/** Every day from the first to the last one, both included. */
export function daysFrom(first: string, last: string): string[] {
  const start = parseCalendarDateKey(first)
  const end = parseCalendarDateKey(last)
  if (!start || !end) return []
  const days: string[] = []
  for (
    let day = start;
    compareCalendarDates(day, end) <= 0;
    day = addCalendarDays(day, 1)
  )
    days.push(calendarDateKey(day))
  return days
}

/** How many days the date is behind today, or zero when it is not. */
export const daysOverdue = (date: string, today: string) =>
  Math.max(0, daysFrom(date, today).length - 1)

export function dayText(date: string, format: DateFormat, locale: string) {
  const day = parseCalendarDateKey(date)
  return day ? formatDate(day, format, { locale }) : ''
}

export function dayStates(
  first: string,
  dates: RecordDialogLegal2CountedDates,
): { date: string; state: DeadlineDayState }[] {
  const skipped = new Set(dates.skipped.map(({ date }) => date))
  const stateOf = (date: string): DeadlineDayState => {
    if (date === dates.fatalDate) return 'fatal'
    if (date === dates.internalDate) return 'internal'
    if (date === dates.publishedOn) return 'published'
    if (date < dates.publishedOn || skipped.has(date)) return 'skipped'
    return 'counted'
  }
  return daysFrom(first, dates.fatalDate).map((date) => ({
    date,
    state: stateOf(date),
  }))
}

/** The days that do not count, together by reason, each with its period when it can be read: one stretch, or a few dates. */
export function skippedReasons(
  skipped: RecordDialogLegal2CountedDates['skipped'],
  locale: string,
): { days: number; period: string | null; reason: string }[] {
  const reasons = new Map<string, string[]>()
  for (const { date, reason } of skipped)
    reasons.set(reason, [...(reasons.get(reason) ?? []), date])

  return [...reasons].map(([reason, unsorted]) => {
    const dates = [...unsorted].sort()
    const first = dates[0] ?? ''
    const last = dates.at(-1) ?? ''
    const from = parseCalendarDateKey(first)
    const to = parseCalendarDateKey(last)
    const oneStretch = daysFrom(first, last).length === dates.length
    let period: string | null = null
    if (from && to && dates.length > 1 && oneStretch)
      period = formatDateRange(from, to, 'day', { locale })
    else if (dates.length <= LISTED_DATES)
      period = dates.map((date) => dayText(date, 'day', locale)).join(', ')
    return { days: dates.length, period, reason }
  })
}
