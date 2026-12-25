import {
  type AmountFormatOptions,
  formatAmount,
} from '@tc96/core/helpers/format'
import type { DashboardFormatProps, DashboardValueFormat } from './types'

export const defaultDashboardLocale = 'en-US'
export const defaultDashboardCurrency = 'BRL'

export function createDashboardFormatter({
  currency = defaultDashboardCurrency,
  locale = defaultDashboardLocale,
}: DashboardFormatProps = {}) {
  const valueFormat = (
    format: DashboardValueFormat = 'number',
  ): AmountFormatOptions => {
    if (format === 'currency')
      return { currency, locale, maximumFractionDigits: 0, style: 'currency' }
    if (format === 'percent')
      return {
        locale,
        maximumFractionDigits: 1,
        minimumFractionDigits: 0,
        style: 'percent',
      }
    return { locale, maximumFractionDigits: 1, style: 'decimal' }
  }

  const value = (amount: number, format?: DashboardValueFormat) =>
    formatAmount(amount, valueFormat(format))

  const exactCurrency = (amount: number) =>
    formatAmount(amount, { currency, locale, style: 'currency' })

  return { currency: exactCurrency, value, valueFormat }
}

export type DashboardFormatter = ReturnType<typeof createDashboardFormatter>
