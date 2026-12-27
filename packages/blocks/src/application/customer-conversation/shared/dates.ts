import {
  dayOffsetInTimeZone,
  formatDate,
  formatRelativeDay,
  parseIsoDate,
  resolveTimeZone,
} from '@tc96/core/helpers/date'

export interface ConversationDates {
  locale: string
  timeZone?: string
  today?: Date
}

const offsetOf = (at: Date, { timeZone, today }: ConversationDates) =>
  today ? dayOffsetInTimeZone(today, at, resolveTimeZone(timeZone)) : undefined

export function messageTime(at: string, dates: ConversationDates): string {
  const date = parseIsoDate(at)
  return date ? formatDate(date, 'time', dates) : ''
}

export function messageDay(at: string, dates: ConversationDates): string {
  const date = parseIsoDate(at)
  if (!date) return ''
  const offset = offsetOf(date, dates)
  return offset === 0 || offset === -1
    ? formatRelativeDay(offset, dates.locale)
    : formatDate(date, 'date', dates)
}

export function rowTime(at: string, dates: ConversationDates): string {
  const date = parseIsoDate(at)
  if (!date) return ''
  const offset = offsetOf(date, dates)
  if (offset === 0) return formatDate(date, 'time', dates)
  if (offset === -1) return formatRelativeDay(offset, dates.locale)
  return formatDate(date, 'dayNumeric', dates)
}
