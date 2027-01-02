import { calendarDateKey } from '@tc96/core/helpers/calendar-date'
import { parseIsoDate, resolveTimeZone } from '@tc96/core/helpers/date'
import { formatAmount } from '@tc96/core/helpers/format'
import { toZonedDateTime } from '@tc96/core/helpers/zoned-date-time'
import type { RecordDialogDefinition } from '@tc96/patterns/records/record-dialog/core'
import type {
  FinanceRecordDialogClientMoneyKind,
  FinanceRecordDialogEntryKind,
  FinanceRecordDialogEntryType,
  FinanceRecordDialogStatementDirection,
} from './finance-types'

const dayPattern = /^\d{4}-\d{2}-\d{2}$/

export function financeRecordDayOf(
  value: string | null | undefined,
  timeZone?: string,
): string | null {
  if (!value) return null
  if (dayPattern.test(value)) return value
  const date = parseIsoDate(value)
  if (!date) return null
  return calendarDateKey(toZonedDateTime(date, resolveTimeZone(timeZone)).date)
}

export function formatCents(
  cents: number,
  { currency, locale }: { currency: string; locale: string },
): string {
  return formatAmount(cents / 100, { currency, locale })
}

export function entryKindOf(
  type: FinanceRecordDialogEntryType,
  hasContract: boolean,
): FinanceRecordDialogEntryKind {
  if (type === 'income') return hasContract ? 'fee' : 'other_income'
  return type
}

export function clientMoneyKindOf(
  kind: FinanceRecordDialogClientMoneyKind,
): 'client_money_in' | 'client_money_out' {
  return kind === 'received' ? 'client_money_in' : 'client_money_out'
}

export function signedStatementAmount(
  direction: FinanceRecordDialogStatementDirection,
  amountCents: number,
) {
  const magnitude = Math.abs(amountCents)
  return direction === 'in' ? magnitude : -magnitude
}

export function splitStatementAmount(amountCents: number): {
  amountCents: number
  direction: FinanceRecordDialogStatementDirection
} {
  return {
    amountCents: Math.abs(amountCents),
    direction: amountCents < 0 ? 'out' : 'in',
  }
}

export function financeRecordDialogSeed(
  schema: RecordDialogDefinition,
  values: Readonly<Record<string, unknown>>,
  timeZone?: string,
): Record<string, unknown> {
  const seed: Record<string, unknown> = {}
  if (schema.headline) {
    const { title } = schema.headline
    for (const id of [
      title.kind === 'money' ? title.id : 'title',
      'description',
    ])
      if (values[id] !== undefined) seed[id] = values[id]
  }
  for (const property of schema.properties) {
    const value = values[property.id]
    if (value === undefined) continue
    seed[property.id] =
      property.kind === 'date' && typeof value === 'string'
        ? (financeRecordDayOf(value, timeZone) ?? value)
        : value
  }
  return seed
}

export const hasFinanceRecordProperty = (
  schema: RecordDialogDefinition,
  id: string,
) => schema.properties.some((property) => property.id === id)
