import { expect, test } from 'vitest'
import { settlementOf } from '../../domain/settlement.ts'
import type { Settlement, Split, Transaction } from '../../domain/types.ts'
import { december, transaction } from './fixtures.ts'

const split = (
  mode: Split['mode'],
  incomes: Record<string, number>,
): Split => ({
  mode,
  shares: Object.entries(incomes).map(([personId, incomeCents]) => ({
    incomeCents,
    personId,
  })),
})

const paid = (paidById: string | null, amountCents: number): Transaction =>
  transaction({ accountId: null, amountCents, paidById })

const settle = (rule: Split, transactions: Transaction[]) =>
  settlementOf(rule, transactions, december)

const sharesOf = ({ members }: Settlement) =>
  members.map(({ shareCents }) => shareCents)

/** The balance of each one after the payments: zero when the settlement is right. */
const balancesAfter = ({ members, payments }: Settlement) =>
  members.map(({ paidCents, personId, shareCents }) =>
    payments.reduce((balance, { amountCents, fromId, toId }) => {
      if (fromId === personId) return balance + amountCents
      return toId === personId ? balance - amountCents : balance
    }, paidCents - shareCents),
  )

const couple = { caio: 300_000, helena: 600_000 }

test('AC-15: equal parts, and one pays the other', () => {
  const settlement = settle(split('equal', couple), [
    paid('helena', 30_000),
    paid('caio', 10_000),
  ])
  expect(settlement).toMatchObject({
    payments: [{ amountCents: 10_000, fromId: 'caio', toId: 'helena' }],
    totalCents: 40_000,
  })
  expect(sharesOf(settlement)).toEqual([20_000, 20_000])
})

test('AC-15: by income, a total that does not divide still adds up to the cent', () => {
  const settlement = settle(split('income', couple), [
    paid('helena', 10_000),
    paid('caio', 1),
  ])
  expect(sharesOf(settlement)).toEqual([3334, 6667])
  expect(balancesAfter(settlement)).toEqual([0, 0])
})

test.each([1, 2, 100, 10_001, 99_999])(
  'AC-15: %i cents among three close every balance',
  (total) => {
    const incomes = { a: 123_456, b: 654_321, c: 77_777 }
    for (const mode of ['equal', 'income'] as const) {
      const settlement = settle(split(mode, incomes), [
        paid('a', total),
        paid('b', total * 2),
      ])
      expect(sharesOf(settlement).reduce((sum, share) => sum + share, 0)).toBe(
        total * 3,
      )
      expect(new Set(balancesAfter(settlement))).toEqual(new Set([0]))
      expect(
        settlement.payments.every(({ amountCents }) => amountCents > 0),
      ).toBe(true)
    }
  },
)

test('AC-15: joint money, what is expected and other months stay out', () => {
  expect(
    settle(split('equal', couple), [
      paid(null, 50_000),
      transaction({ paidById: 'helena', status: 'expected' }),
      transaction({ date: '2026-11-30', paidById: 'helena' }),
      transaction({ kind: 'income', paidById: 'helena' }),
    ]),
  ).toMatchObject({ payments: [], totalCents: 0 })
})

test('AC-15: with no income known, the parts are equal', () => {
  expect(
    sharesOf(
      settle(split('income', { caio: 0, helena: 0 }), [paid('caio', 1000)]),
    ),
  ).toEqual([500, 500])
})

test('AC-15: a payer outside the split gets the money back', () => {
  const settlement = settle(split('equal', couple), [paid('lucia', 1000)])
  expect(settlement.payments).toEqual([
    { amountCents: 500, fromId: 'caio', toId: 'lucia' },
    { amountCents: 500, fromId: 'helena', toId: 'lucia' },
  ])
  expect(balancesAfter(settlement)).toEqual([0, 0, 0])
})
