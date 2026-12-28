import { expect, test } from 'bun:test'
import { accountBalanceRowOf } from './finance-7-definition'
import type { AccountBalance } from './types'

const account: AccountBalance = {
  balanceCents: 120_000,
  expectedBalanceCents: 90_000,
  id: 'joint',
  institution: 'Bank',
  lastMovementOn: '2026-12-27',
  title: 'Joint account',
  type: 'bank',
}

test('an account that sets no rule offers nothing and is not archived', () => {
  expect(accountBalanceRowOf(account)).toMatchObject({
    archived: false,
    canAdjust: false,
    canArchive: false,
    canEdit: false,
    canTransfer: false,
  })
})

test('an account keeps the rules it sets', () => {
  expect(
    accountBalanceRowOf({ ...account, archived: true, canArchive: true }),
  ).toMatchObject({ archived: true, canArchive: true, canEdit: false })
})

test('an unknown type joins the other accounts', () => {
  const savings = { ...account, type: 'savings' } as unknown as AccountBalance
  expect(accountBalanceRowOf(savings).type).toBe('other')
  expect(accountBalanceRowOf(account).type).toBe('bank')
})
