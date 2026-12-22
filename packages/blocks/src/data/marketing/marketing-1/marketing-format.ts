import { formatAmount } from '@tc96/core/helpers/format'
import type { MarketingFormat } from './types'

/** The number formats the cells read from `options.format`. */
export function createMarketingFormat(
  currency: string,
  locale: string,
): MarketingFormat {
  return {
    delta: (ratio) =>
      formatAmount(ratio, {
        locale,
        maximumFractionDigits: 1,
        minimumFractionDigits: 0,
        signDisplay: 'exceptZero',
        style: 'percent',
      }),
    money: (amount, fractionDigits = 0) =>
      formatAmount(amount, {
        currency,
        locale,
        maximumFractionDigits: fractionDigits,
        minimumFractionDigits: fractionDigits,
        style: 'currency',
      }),
    number: (amount, fractionDigits = 0) =>
      formatAmount(amount, {
        locale,
        maximumFractionDigits: fractionDigits,
        minimumFractionDigits: fractionDigits,
        style: 'decimal',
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
