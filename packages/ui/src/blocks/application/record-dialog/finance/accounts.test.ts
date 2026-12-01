import { describe, expect, it } from 'bun:test'
import { accountOptions, accountsForRole, defaultAccountId } from './accounts'
import { defaultFinanceRecordDialogLabels } from './labels'
import type { FinanceRecordDialogAccount } from './types'
import { financeRecordDialogLabelsPtBr } from './vocabulary'

const accounts: readonly FinanceRecordDialogAccount[] = [
  { id: 'bank', isDefault: true, label: 'Main', type: 'bank' },
  { id: 'cash', label: 'Petty cash', type: 'cash' },
  { id: 'card', label: 'Visa', type: 'credit_card' },
  { id: 'untyped', label: 'Legacy' },
]
const ids = (list: readonly FinanceRecordDialogAccount[]) =>
  list.map(({ id }) => id)

describe('accountsForRole', () => {
  it('offers a credit card for expenses and as a transfer destination', () => {
    expect(ids(accountsForRole(accounts, 'expense'))).toContain('card')
    expect(ids(accountsForRole(accounts, 'destination'))).toContain('card')
  })

  it('never offers a credit card for income or as a transfer origin', () => {
    expect(ids(accountsForRole(accounts, 'income'))).toEqual([
      'bank',
      'cash',
      'untyped',
    ])
    expect(ids(accountsForRole(accounts, 'origin'))).not.toContain('card')
  })

  it('never picks a credit card as the default account', () => {
    const only = [
      { id: 'card', isDefault: true, label: 'Visa', type: 'credit_card' },
    ] as const
    expect(defaultAccountId(accountsForRole(only, 'income'))).toBeNull()
    expect(defaultAccountId(accountsForRole(only, 'expense'))).toBeNull()
    expect(defaultAccountId(accounts)).toBe('bank')
  })
})

describe('accountOptions', () => {
  it('shows the account type after the name', () => {
    expect(
      accountOptions(accounts, defaultFinanceRecordDialogLabels)[2],
    ).toEqual({
      label: 'Visa · Credit card',
      value: 'card',
    })
    expect(
      accountOptions(accounts, financeRecordDialogLabelsPtBr)[2]?.label,
    ).toBe('Visa · Cartão de crédito')
    expect(
      accountOptions(accounts, defaultFinanceRecordDialogLabels)[3]?.label,
    ).toBe('Legacy')
  })
})
