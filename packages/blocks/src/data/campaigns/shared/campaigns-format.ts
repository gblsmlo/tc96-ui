import { formatAmount } from '@tc96/core/helpers/format'
import type { CampaignFormat } from './types'

/** The number formats the cells read from `options.format`. */
export function createCampaignFormat(
  currency: string,
  locale: string,
): CampaignFormat {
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
    percent: (ratio, fractionDigits = 0) =>
      formatAmount(ratio, {
        locale,
        maximumFractionDigits: fractionDigits,
        minimumFractionDigits: fractionDigits,
        style: 'percent',
      }),
  }
}
