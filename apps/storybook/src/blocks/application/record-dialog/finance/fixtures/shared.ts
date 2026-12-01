import type { FinanceRecordDialogAccount } from '@tc96/ui/blocks/application/record-dialog/finance'

export const financeRecordDialogToday = '2026-12-01'

export const financeRecordDialogTimeZone = 'America/Sao_Paulo'

export const withoutDefaultAccount = (
  accounts: readonly FinanceRecordDialogAccount[],
) => accounts.map(({ isDefault: _isDefault, ...account }) => account)

export const withDefaultAccount = (
  accounts: readonly FinanceRecordDialogAccount[],
  id: string,
) =>
  accounts.map(({ isDefault: _isDefault, ...account }) =>
    account.id === id ? { ...account, isDefault: true } : account,
  )
