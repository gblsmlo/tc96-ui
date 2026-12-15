import { describe, expect, it } from 'bun:test'
import { accountTypeIcons } from '@tc96/primitives/lib/vocabulary'
import {
  accountMarkOptions,
  accountOptions,
  accountsForRole,
  categoryOptions,
  defaultAccountId,
} from './finance-accounts'
import type { FinanceRecordDialogAccount } from './finance-types'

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
    expect(defaultAccountId(only, 'income')).toBeNull()
    expect(defaultAccountId(only, 'expense')).toBeNull()
    expect(defaultAccountId(accounts, 'income')).toBe('bank')
  })
})

describe('accountOptions', () => {
  it('shows the account type after the name', () => {
    expect(accountOptions(accounts, 'expense')[2]).toEqual({
      label: 'Visa · Cartão de crédito',
      value: 'card',
    })
    expect(accountOptions(accounts, 'expense')[3]?.label).toBe('Legacy')
  })
})

describe('categoryOptions', () => {
  const categories = [
    { direction: 'income', id: 'fees', label: 'Honorários' },
    { direction: 'expense', id: 'rent', label: 'Aluguel' },
    { id: 'other', label: 'Outros' },
  ] as const

  it('offers the categories of the entry direction and the undirected ones', () => {
    expect(
      categoryOptions(categories, 'income').map(({ value }) => value),
    ).toEqual(['fees', 'other'])
    expect(
      categoryOptions(categories, 'expense').map(({ value }) => value),
    ).toEqual(['rent', 'other'])
    expect(categoryOptions(categories, null)).toHaveLength(3)
  })
})

describe('accountMarkOptions', () => {
  it('marks each account with its type icon or its logo and hides a card as origin', () => {
    const marked = [
      { id: 'itau', imageUrl: '/itau.svg', label: 'Itaú PJ', type: 'bank' },
      { id: 'cartao', label: 'Cartão corporativo', type: 'credit_card' },
    ] as const
    const origin = accountMarkOptions(marked, 'origin')
    expect(origin.map(({ value }) => value)).toEqual(['itau'])
    expect(origin[0]).toMatchObject({ imageUrl: '/itau.svg', label: 'Itaú PJ' })
    const destination = accountMarkOptions(marked, 'destination')
    expect(destination[1]?.icon).toBe(accountTypeIcons.credit_card)
  })
})
