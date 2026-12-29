import {
  addCalendarDays,
  isSameCalendarDate,
  parseCalendarDateKey,
} from '@tc96/core/helpers/calendar-date'
import {
  formatDate,
  formatRelativeDay,
  parseIsoDate,
  resolveTimeZone,
} from '@tc96/core/helpers/date'
import { toZonedDateTime } from '@tc96/core/helpers/zoned-date-time'

export function hearingTime(
  startsAt: string,
  today: string,
  {
    locale,
    timeZone,
  }: { locale?: string | undefined; timeZone?: string | undefined },
): string {
  const start = parseIsoDate(startsAt)
  if (!start) return startsAt

  const options = {
    ...(locale ? { locale } : {}),
    timeZone: resolveTimeZone(timeZone),
  }
  const day = toZonedDateTime(start, options.timeZone).date
  const reference = parseCalendarDateKey(today)
  const offset = reference
    ? [0, 1].find((days) =>
        isSameCalendarDate(addCalendarDays(reference, days), day),
      )
    : undefined
  const dayText =
    offset === undefined
      ? formatDate(day, 'weekdayDay', options)
      : formatRelativeDay(offset, locale)

  return `${dayText}, ${formatDate(start, 'time', options)}`
}
