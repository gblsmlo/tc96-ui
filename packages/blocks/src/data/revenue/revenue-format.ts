import { formatDate, parseDayOrInstant } from '@tc96/core/helpers/date'
import { formatAmount } from '@tc96/core/helpers/format'
import type { RevenueFormat } from './types'

export function createRevenueFormat(
  currency: string,
  locale: string,
): RevenueFormat {
  return {
    date: (day) => {
      const parsed = parseDayOrInstant(day)
      return parsed ? formatDate(parsed, 'date', { locale }) : day
    },
    money: (amount) =>
      formatAmount(amount, {
        currency,
        locale,
        maximumFractionDigits: 0,
        minimumFractionDigits: 0,
        style: 'currency',
      }),
    percent: (ratio) =>
      formatAmount(ratio, {
        locale,
        maximumFractionDigits: 0,
        minimumFractionDigits: 0,
        style: 'percent',
      }),
  }
}

export function fillRevenueText(
  template: string,
  values: Readonly<Record<string, number | string>>,
): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) =>
    key in values ? String(values[key]) : match,
  )
}
