import type { DateFormat } from '@tc96/core/helpers/date'
import { formatDate, parseDayOrInstant } from '@tc96/core/helpers/date'
import { defaultDashboardLocale } from './format'

export function createDateFormatter({
  locale = defaultDashboardLocale,
  timeZone,
}: {
  locale?: string
  timeZone?: string
} = {}) {
  const format = (format: DateFormat) => (iso: string) => {
    const value = parseDayOrInstant(iso)
    return value ? formatDate(value, format, { locale, timeZone }) : iso
  }
  const month = format('month')

  return {
    dayMonth: format('dayNumeric'),
    fullDate: format('dateNumeric'),
    month: (isoMonth: string) => month(`${isoMonth.slice(0, 7)}-15`),
    time: format('time'),
    weekday: format('weekday'),
  }
}

export type DateFormatter = ReturnType<typeof createDateFormatter>
