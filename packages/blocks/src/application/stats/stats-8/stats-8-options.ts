import { formatDate, parseDayOrInstant } from '@tc96/core/helpers/date'
import { createAmountFormatter } from '@tc96/core/helpers/format'
import { defineStatusAppearance } from '@tc96/primitives/lib/vocabulary'
import type { Stats8AccountStatus } from './types'

export type Stats8Direction = 'in' | 'none' | 'out'

export const stats8AccountStatuses: readonly Stats8AccountStatus[] = [
  'reconciled',
  'pending',
  'divergent',
]

export const stats8AccountStatusAppearance =
  defineStatusAppearance<Stats8AccountStatus>({
    divergent: 'divergent',
    pending: 'pending',
    reconciled: 'reconciled',
  })

export function formatStatsFinanceDay(day: string, locale: string): string {
  const parsed = parseDayOrInstant(day.slice(0, 10))
  return parsed ? formatDate(parsed, 'dateNumeric', { locale }) : ''
}

export function createStatsFinanceAmountFormatter(
  currency: string,
  locale: string,
) {
  const plain = createAmountFormatter({ currency, locale })
  const signed = createAmountFormatter({
    currency,
    locale,
    signDisplay: 'exceptZero',
  })
  return (cents: number, direction: Stats8Direction = 'none') => {
    if (direction === 'none') return plain.format(cents / 100)
    const magnitude = Math.abs(cents) / 100
    return signed.format(direction === 'in' ? magnitude : -magnitude)
  }
}
