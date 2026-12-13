import { formatDate, parseDayOrInstant } from '@tc96/core/helpers/date'
import { createAmountFormatter } from '@tc96/core/helpers/format'
import { defineStatusAppearance } from '@tc96/primitives/lib/vocabulary'
import type { StatsFinanceAccountStatus } from './types'

export type StatsFinanceDirection = 'in' | 'none' | 'out'

export const statsFinanceAccountStatuses: readonly StatsFinanceAccountStatus[] =
  ['reconciled', 'pending', 'divergent']

export const statsFinanceAccountStatusAppearance =
  defineStatusAppearance<StatsFinanceAccountStatus>({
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
  return (cents: number, direction: StatsFinanceDirection = 'none') => {
    if (direction === 'none') return plain.format(cents / 100)
    const magnitude = Math.abs(cents) / 100
    return signed.format(direction === 'in' ? magnitude : -magnitude)
  }
}
