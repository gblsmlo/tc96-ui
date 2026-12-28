import {
  type AmountFormatOptions,
  createAmountFormatter,
} from '@tc96/core/helpers/format'
import type { SettingsPreference4AmountFormat } from './types'

const separators: Record<
  SettingsPreference4AmountFormat,
  { decimal: string; group: string }
> = {
  'comma-dot': { decimal: '.', group: ',' },
  'dot-comma': { decimal: ',', group: '.' },
  'space-comma': { decimal: ',', group: '\u00A0' },
}

/** The amount formats, in the order of the select. */
export const amountFormats: readonly SettingsPreference4AmountFormat[] = [
  'dot-comma',
  'comma-dot',
  'space-comma',
]

/**
 * Writes an amount with the separators of an amount format. The locale still
 * places the currency symbol and the sign.
 *
 * @param value - The amount, in units of the currency.
 * @param format - The separators of thousands and decimals.
 * @param options - The options of `formatAmount`.
 */
export function formatAmountAs(
  value: number,
  format: SettingsPreference4AmountFormat,
  options?: AmountFormatOptions,
): string {
  const { decimal, group } = separators[format]
  return createAmountFormatter(options)
    .formatToParts(value)
    .map((part) => {
      if (part.type === 'decimal') return decimal
      if (part.type === 'group') return group
      return part.value
    })
    .join('')
}
