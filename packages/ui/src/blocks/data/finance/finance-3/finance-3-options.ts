import {
  ArrowDownLeftIcon,
  ArrowsLeftRightIcon,
  ArrowUpRightIcon,
} from '@phosphor-icons/react'
import { propertyDisplayIcons } from '@tc96/ui/patterns/properties/core'
import type { DataOptionAppearance } from '../../shared/properties/types'
import type {
  Finance3CategoryDirection,
  Finance3ChargeStatus,
  Finance3Direction,
  Finance3EntryColumnId,
  Finance3EntryKind,
  Finance3EntrySortColumn,
  Finance3EntryType,
  Finance3FeeType,
  Finance3Situation,
  Finance3Variant,
  Finance3View,
} from './types'

export const finance3Variants: readonly Finance3Variant[] = [
  'entries',
  'receivables',
  'statement',
  'clientMoney',
]

export const finance3Views: readonly Finance3View[] = [
  'all',
  'receivable',
  'payable',
  'collection',
  'settled',
]

export const finance3Situations: readonly Finance3Situation[] = [
  'open',
  'overdue',
  'settled',
  'renegotiated',
  'canceled',
]

export const finance3SituationAppearance = {
  canceled: { icon: propertyDisplayIcons.status, tone: 'neutral' },
  open: { icon: propertyDisplayIcons.status, tone: 'neutral' },
  overdue: { icon: propertyDisplayIcons.status, tone: 'danger' },
  renegotiated: { icon: propertyDisplayIcons.status, tone: 'neutral' },
  settled: { icon: propertyDisplayIcons.status, tone: 'success' },
} as const satisfies Record<Finance3Situation, DataOptionAppearance>

export const finance3EntryKinds: readonly Finance3EntryKind[] = [
  'fee',
  'other_income',
  'expense',
  'transfer',
  'expense_reimbursement',
  'client_money_in',
  'client_money_out',
]

export const finance3KindDirection = {
  client_money_in: 'in',
  client_money_out: 'out',
  expense: 'out',
  expense_reimbursement: 'in',
  fee: 'in',
  other_income: 'in',
  transfer: 'none',
} as const satisfies Record<Finance3EntryKind, Finance3Direction>

const inflow: DataOptionAppearance = {
  icon: ArrowDownLeftIcon,
  tone: 'success',
}
const outflow: DataOptionAppearance = {
  icon: ArrowUpRightIcon,
  tone: 'neutral',
}

export const finance3KindAppearance = {
  client_money_in: inflow,
  client_money_out: outflow,
  expense: outflow,
  expense_reimbursement: inflow,
  fee: inflow,
  other_income: inflow,
  transfer: { icon: ArrowsLeftRightIcon, tone: 'neutral' },
} as const satisfies Record<Finance3EntryKind, DataOptionAppearance>

export const finance3CategoryDirectionOf = {
  in: 'income',
  none: null,
  out: 'expense',
} as const satisfies Record<Finance3Direction, Finance3CategoryDirection | null>

export const finance3EntryTypes: readonly Finance3EntryType[] = [
  'income',
  'expense',
  'transfer',
]

export const finance3FeeTypes: readonly Finance3FeeType[] = [
  'contractual',
  'success',
  'sucumbencia',
]

export const finance3ChargeStatuses: readonly Finance3ChargeStatus[] = [
  'active',
  'paid',
  'canceled',
  'amount_mismatch',
  'paid_after_cancel',
]

export const finance3ChargeAppearance = {
  active: { icon: propertyDisplayIcons.status, tone: 'info' },
  amount_mismatch: { icon: propertyDisplayIcons.status, tone: 'danger' },
  canceled: { icon: propertyDisplayIcons.status, tone: 'neutral' },
  paid: { icon: propertyDisplayIcons.status, tone: 'success' },
  paid_after_cancel: { icon: propertyDisplayIcons.status, tone: 'danger' },
} as const satisfies Record<Finance3ChargeStatus, DataOptionAppearance>

export const finance3DefaultHiddenColumns: readonly Finance3EntryColumnId[] = [
  'account',
  'category',
  'feeType',
  'responsible',
]

export const finance3EntrySortColumns: readonly Finance3EntrySortColumn[] = [
  'description',
  'kind',
  'feeType',
  'payer',
  'target',
  'responsible',
  'account',
  'category',
  'due',
  'amount',
]
