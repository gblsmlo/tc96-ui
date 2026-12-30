import {
  addCalendarDays,
  type CalendarDate,
  isSameCalendarDate,
} from '@tc96/core/helpers/calendar-date'
import { formatDate, formatRelativeDay } from '@tc96/core/helpers/date'
import { toZonedDateTime } from '@tc96/core/helpers/zoned-date-time'

export function dayTime(
  instant: Date,
  today: CalendarDate,
  options: { locale?: string; timeZone: string },
): string {
  const day = toZonedDateTime(instant, options.timeZone).date
  const offset = [0, 1].find((days) =>
    isSameCalendarDate(addCalendarDays(today, days), day),
  )
  const dayText =
    offset === undefined
      ? formatDate(day, 'weekdayDay', options)
      : formatRelativeDay(offset, options.locale)

  return `${dayText}, ${formatDate(instant, 'time', options)}`
}
