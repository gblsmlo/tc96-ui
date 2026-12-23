import { expect, test } from 'vitest'
import { accountBalances, statementOf } from '../../domain/balances.ts'
import { monthSummary } from '../../domain/closing.ts'
import type { Account, Transaction } from '../../domain/types.ts'
import { card, december, payment, purchase, transaction } from './fixtures.ts'

const account = (id: string, openingBalanceCents: number): Account => ({
  archived: false,
  id,
  institution: null,
  name: id,
  openingBalanceCents,
  type: 'checking',
  workspaceId: 'home',
})

const balancesOf = (transactions: Transaction[]) =>
  Object.fromEntries(
    accountBalances({
      accounts: [account('checking', 100_000), account('savings', 0)],
      cards: [card()],
      financialMonth: december,
      today: '2026-12-11',
      transactions,
    }).map(({ accountId, balanceCents, expectedBalanceCents }) => [
      accountId,
      [balanceCents, expectedBalanceCents],
    ]),
  )

const transfer = (values: Partial<Transaction> = {}) =>
  transaction({
    categoryId: null,
    counterpartAccountId: 'savings',
    kind: 'transfer',
    ...values,
  })

test('AC-5: the balance is the opening one plus the settled movements', () => {
  expect(
    balancesOf([
      transaction({ amountCents: 50_000, kind: 'income' }),
      transaction({ amountCents: 20_000 }),
      transfer({ amountCents: 30_000 }),
    ]),
  ).toEqual({ checking: [100_000, 100_000], savings: [30_000, 30_000] })
})

test('AC-5: a transfer and an invoice payment are neither income nor expense', () => {
  const moves = [transfer(), payment()]
  expect(monthSummary(moves, december)).toEqual({
    expenseCents: 0,
    incomeCents: 0,
    surplusCents: 0,
  })
  expect(balancesOf(moves).checking?.[0]).toBe(80_000)
})

test('a purchase on a card and one paid with own money leave the accounts alone', () => {
  const own = transaction({ accountId: null, paidById: 'helena' })
  expect(balancesOf([own, purchase({ date: '2027-02-20' })])).toEqual({
    checking: [100_000, 100_000],
    savings: [0, 0],
  })
})

test('the expected balance counts what is due up to the end of the month, late or not', () => {
  const expected = (values: Partial<Transaction>) =>
    transaction({ status: 'expected', ...values })
  expect(
    balancesOf([
      expected({ amountCents: 1000, date: '2026-11-28' }),
      expected({ amountCents: 2000, date: '2026-12-31' }),
      expected({ amountCents: 4000, date: '2027-01-01' }),
      expected({ amountCents: 8000, date: '2026-12-20', kind: 'income' }),
      transfer({ amountCents: 16_000, status: 'expected' }),
    ]),
  ).toEqual({ checking: [100_000, 89_000], savings: [0, 16_000] })
})

test('the expected balance gives up the rest of the invoices due in the month, once', () => {
  expect(
    balancesOf([
      purchase({ amountCents: 30_000, date: '2026-11-20' }),
      purchase({ amountCents: 70_000, date: '2026-12-10' }),
      payment({ amountCents: 10_000, date: '2026-12-10' }),
      payment({ amountCents: 20_000, status: 'expected' }),
    ]).checking,
  ).toEqual([90_000, 70_000])
})

test('the statement runs the balance through the settled movements by day', () => {
  const later = transaction({ amountCents: 2000, date: '2026-12-09' })
  const first = transfer({ amountCents: 5000, date: '2026-12-02' })
  const back = transfer({
    accountId: 'savings',
    amountCents: 1000,
    counterpartAccountId: 'checking',
    date: '2026-12-05',
  })
  const lines = statementOf(account('checking', 100_000), [
    later,
    first,
    back,
    transaction({ status: 'expected' }),
    transaction({ accountId: 'savings' }),
  ])
  expect(
    lines.map(({ amountCents, balanceCents }) => [amountCents, balanceCents]),
  ).toEqual([
    [-5000, 95_000],
    [1000, 96_000],
    [-2000, 94_000],
  ])
})
