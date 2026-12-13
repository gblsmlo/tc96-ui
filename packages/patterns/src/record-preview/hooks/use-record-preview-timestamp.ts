import { formatDate, parseIsoDate } from '@tc96/core/helpers/date'
import { useMemo } from 'react'

export function useRecordPreviewTimestamp(locale: string, timeZone?: string) {
  return useMemo(
    () => (value: string | null) => {
      const date = parseIsoDate(value)
      return date
        ? formatDate(date, 'dateTimeNumeric', { locale, timeZone })
        : undefined
    },
    [locale, timeZone],
  )
}
