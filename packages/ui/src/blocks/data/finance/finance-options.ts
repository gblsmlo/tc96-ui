import { formatDate, parseDayOrInstant } from '@tc96/ui/helpers/date'
import { createAmountFormatter } from '@tc96/ui/helpers/format'
import {
  accountTypeIcons,
  accountTypes,
  defineStatusAppearance,
  directionAppearance,
  paymentMethodIcons,
} from '@tc96/ui/lib/vocabulary'
import type { DataOptionAppearance } from '../shared/properties/types'
import type {
  FinanceAccountType,
  FinanceChargeStatus,
  FinanceContext,
  FinanceDirection,
  FinanceEntryKind,
  FinanceEntryType,
  FinanceFeeType,
  FinanceGroupBy,
  FinancePaymentMethod,
  FinancePaymentStatus,
  FinanceSituation,
} from './types'

export const financeContexts: readonly FinanceContext[] = [
  'entries',
  'receivables',
  'statement',
  'clientMoney',
  'payments',
]

export const financeGroupings: readonly FinanceGroupBy[] = [
  'stage',
  'kind',
  'client',
  'case',
  'owner',
]

export const financeSituations: readonly FinanceSituation[] = [
  'open',
  'overdue',
  'settled',
  'renegotiated',
  'canceled',
]

export const financeSituationAppearance =
  defineStatusAppearance<FinanceSituation>({
    canceled: 'canceled',
    open: 'open',
    overdue: 'overdue',
    renegotiated: 'renegotiated',
    settled: 'paid',
  })

export const financeEntryKinds: readonly FinanceEntryKind[] = [
  'fee',
  'other_income',
  'expense',
  'transfer',
  'expense_reimbursement',
  'client_money_in',
  'client_money_out',
]

export const financeKindDirection = {
  client_money_in: 'in',
  client_money_out: 'out',
  expense: 'out',
  expense_reimbursement: 'in',
  fee: 'in',
  other_income: 'in',
  transfer: 'none',
} as const satisfies Record<FinanceEntryKind, FinanceDirection>

export const financeKindAppearance: Record<
  FinanceEntryKind,
  DataOptionAppearance
> = {
  client_money_in: directionAppearance[financeKindDirection.client_money_in],
  client_money_out: directionAppearance[financeKindDirection.client_money_out],
  expense: directionAppearance[financeKindDirection.expense],
  expense_reimbursement:
    directionAppearance[financeKindDirection.expense_reimbursement],
  fee: directionAppearance[financeKindDirection.fee],
  other_income: directionAppearance[financeKindDirection.other_income],
  transfer: directionAppearance[financeKindDirection.transfer],
}

export const financeCategoryDirectionOf = {
  in: 'income',
  none: null,
  out: 'expense',
} as const satisfies Record<FinanceDirection, 'expense' | 'income' | null>

export const financeEntryTypes: readonly FinanceEntryType[] = [
  'income',
  'expense',
  'transfer',
]

export const financeFeeTypes: readonly FinanceFeeType[] = [
  'contractual',
  'success',
  'sucumbencia',
]

export const financeChargeStatuses: readonly FinanceChargeStatus[] = [
  'active',
  'paid',
  'canceled',
  'amount_mismatch',
  'paid_after_cancel',
]

export const financeChargeAppearance =
  defineStatusAppearance<FinanceChargeStatus>({
    active: 'active',
    amount_mismatch: 'blocked',
    canceled: 'canceled',
    paid: 'paid',
    paid_after_cancel: 'blocked',
  })

export const financePaymentStatuses: readonly FinancePaymentStatus[] = [
  'settled',
  'pending',
  'refunded',
  'failed',
]

export const financePaymentStatusAppearance =
  defineStatusAppearance<FinancePaymentStatus>({
    failed: 'failed',
    pending: 'pending',
    refunded: 'refunded',
    settled: 'paid',
  })

export const financeAccountTypes: readonly FinanceAccountType[] = accountTypes

export const financeAccountTypeIcons = accountTypeIcons

export const financePaymentMethods: readonly FinancePaymentMethod[] = [
  'pix',
  'boleto',
  'card',
]

export const financePaymentMethodIcons = paymentMethodIcons

export const pickFinance = <TValue extends string>(
  values: readonly TValue[],
  value: string | null,
): TValue | null => values.find((item) => item === value) ?? null

export const financeSignDirection = (cents: number): FinanceDirection => {
  if (cents > 0) return 'in'
  if (cents < 0) return 'out'
  return 'none'
}

export function parseFinanceAmount(
  text: string,
  locale: string,
): number | null {
  const decimal =
    new Intl.NumberFormat(locale)
      .formatToParts(1.1)
      .find((part) => part.type === 'decimal')?.value ?? '.'
  const digits = [...text]
    .filter((char) => /[0-9]/.test(char) || char === decimal)
    .join('')
    .replace(decimal, '.')
  if (!/[0-9]/.test(digits)) return null
  const value = Number(digits)
  return Number.isFinite(value) ? Math.round(value * 100) : null
}

export function formatFinanceDay(day: string, locale: string): string {
  const parsed = parseDayOrInstant(day.slice(0, 10))
  return parsed ? formatDate(parsed, 'dateNumeric', { locale }) : ''
}

export function createFinanceAmountFormatter(currency: string, locale: string) {
  const plain = createAmountFormatter({ currency, locale })
  const signed = createAmountFormatter({
    currency,
    locale,
    signDisplay: 'exceptZero',
  })
  return (cents: number, direction: FinanceDirection = 'none') => {
    if (direction === 'none') return plain.format(cents / 100)
    const magnitude = Math.abs(cents) / 100
    return signed.format(direction === 'in' ? magnitude : -magnitude)
  }
}
