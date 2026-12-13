import type {
  FinanceRecordDialogAccount,
  FinanceRecordDialogLabels,
} from './types'

export type FinanceRecordAccountRole =
  | 'destination'
  | 'expense'
  | 'income'
  | 'origin'

const roleAcceptsCreditCard: Record<FinanceRecordAccountRole, boolean> = {
  destination: true,
  expense: true,
  income: false,
  origin: false,
}

export function accountsForRole(
  accounts: readonly FinanceRecordDialogAccount[],
  role: FinanceRecordAccountRole,
) {
  return roleAcceptsCreditCard[role]
    ? accounts
    : accounts.filter(({ type }) => type !== 'credit_card')
}

export function accountOptions(
  accounts: readonly FinanceRecordDialogAccount[],
  labels: FinanceRecordDialogLabels,
) {
  return accounts.map(({ id, label, type }) => ({
    label: type ? `${label} · ${labels.accountTypes[type]}` : label,
    value: id,
  }))
}

export const defaultAccountId = (
  accounts: readonly FinanceRecordDialogAccount[],
) =>
  accounts.find(({ isDefault, type }) => isDefault && type !== 'credit_card')
    ?.id ?? null
