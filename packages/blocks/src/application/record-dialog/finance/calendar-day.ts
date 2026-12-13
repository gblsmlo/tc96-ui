import {
  calendarDateFromDate,
  calendarDateKey,
  calendarDateToDate,
  parseCalendarDateKey,
} from '@tc96/core/helpers/calendar-date'
import { parseIsoDate, resolveTimeZone } from '@tc96/core/helpers/date'
import { toZonedDateTime } from '@tc96/core/helpers/zoned-date-time'

const dayPattern = /^\d{4}-\d{2}-\d{2}$/

export const serializeFinanceRecordDay = (date: Date) =>
  calendarDateKey(calendarDateFromDate(date))

export function financeRecordDayOf(
  value: string | null | undefined,
  timeZone?: string,
) {
  if (!value) return null
  if (dayPattern.test(value)) return value
  const date = parseIsoDate(value)
  if (!date) return null
  return calendarDateKey(toZonedDateTime(date, resolveTimeZone(timeZone)).date)
}

export function normalizeFinanceRecordDays<T extends Record<string, unknown>>(
  draft: T,
  ids: readonly string[],
  timeZone: string | undefined,
): T {
  const next: Record<string, unknown> = { ...draft }
  for (const id of ids) {
    const value = next[id]
    if (typeof value === 'string')
      next[id] = financeRecordDayOf(value, timeZone) ?? value
  }
  return next as T
}

export function financeRecordDayDisplay(
  value: string | null,
  timeZone: string | undefined,
) {
  const day = financeRecordDayOf(value, timeZone)
  return day
    ? { timeZone: 'UTC', value: `${day}T12:00:00.000Z` }
    : { timeZone, value }
}

export function financeRecordDayLimit(today: string | undefined) {
  const day = today ? parseCalendarDateKey(today) : null
  return day ? calendarDateToDate(day) : null
}
