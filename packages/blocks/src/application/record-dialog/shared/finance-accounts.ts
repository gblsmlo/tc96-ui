import type { PropertyOption } from '@tc96/patterns/properties/core'
import {
  type AccountType,
  accountTypeIcons,
  accountTypeLabels,
} from '@tc96/primitives/lib/vocabulary'
import type {
  FinanceRecordDialogAccount,
  FinanceRecordDialogCategoryOption,
  FinanceRecordDialogOption,
} from './finance-types'

export type FinanceRecordAccountRole =
  'destination' | 'expense' | 'income' | 'origin'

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
  role: FinanceRecordAccountRole,
  typeLabels: Readonly<Record<AccountType, string>> = accountTypeLabels,
): readonly PropertyOption[] {
  return accountsForRole(accounts, role).map(({ id, label, type }) => ({
    label: type ? `${label} · ${typeLabels[type]}` : label,
    value: id,
  }))
}

export function accountMarkOptions(
  accounts: readonly FinanceRecordDialogAccount[],
  role: FinanceRecordAccountRole,
): readonly PropertyOption[] {
  return accountsForRole(accounts, role).map(
    ({ id, imageUrl, label, type }) => ({
      icon: accountTypeIcons[type ?? 'other'],
      imageUrl,
      label,
      value: id,
    }),
  )
}

export const defaultAccountId = (
  accounts: readonly FinanceRecordDialogAccount[],
  role: FinanceRecordAccountRole,
) =>
  accountsForRole(accounts, role).find(
    ({ isDefault, type }) => isDefault && type !== 'credit_card',
  )?.id ?? null

export function categoryOptions(
  categories: readonly FinanceRecordDialogCategoryOption[],
  direction: 'expense' | 'income' | null,
): readonly PropertyOption[] {
  return toPropertyOptions(
    categories.filter(
      (category) =>
        direction === null ||
        !category.direction ||
        category.direction === direction,
    ),
  )
}

export function toPropertyOptions(
  options: readonly FinanceRecordDialogOption[] | undefined,
): readonly PropertyOption[] {
  return (options ?? []).map(({ id, label }) => ({ label, value: id }))
}
