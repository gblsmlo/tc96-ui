import { expect, test } from 'vitest'
import { closingIssues, monthSummary } from '../../domain/closing.ts'
import type { Day, Transaction } from '../../domain/types.ts'
import { card, december, payment, purchase, transaction } from './fixtures.ts'

const issuesOf = (transactions: Transaction[], today: Day = '2027-01-01') =>
  closingIssues({
    cards: [card()],
    financialMonth: december,
    today,
    transactions,
  })

test('AC-13: a month that ended with nothing pending can close', () => {
  expect(
    issuesOf([
      transaction(),
      purchase({ date: '2026-11-20' }),
      payment({ date: '2026-12-17' }),
    ]),
  ).toEqual([])
})

test('AC-13: the last day of the month is still inside it', () => {
  expect(issuesOf([], '2026-12-31')).toEqual([
    { endsOn: '2026-12-31', type: 'not_ended' },
  ])
})

test('AC-13: what is expected or has no category stops it, only when dated in it', () => {
  const pending = [
    transaction({ status: 'expected' }),
    transaction({ categoryId: null }),
    purchase({ categoryId: null, date: '2026-12-20' }),
    transaction({ categoryId: null, kind: 'transfer' }),
  ]
  expect(issuesOf(pending)).toEqual([
    { count: 1, type: 'expected' },
    { count: 2, type: 'uncategorized' },
  ])
  expect(
    issuesOf([
      transaction({ date: '2027-01-02', status: 'expected' }),
      transaction({ categoryId: null, date: '2026-11-30' }),
    ]),
  ).toEqual([])
})

test('AC-13: an invoice due in the month stops it until it is paid in full', () => {
  const bought = purchase({ date: '2026-11-20' })
  const issue = { cardId: 'card', month: '2026-12', type: 'unpaid_invoice' }
  expect(issuesOf([bought])).toEqual([issue])
  expect(issuesOf([bought, payment({ amountCents: 9999 })])).toEqual([issue])
  expect(issuesOf([purchase({ date: '2026-12-20' })])).toEqual([])
})

test('the summary takes what is settled in the month', () => {
  expect(
    monthSummary(
      [
        transaction({ amountCents: 90_000, kind: 'income' }),
        transaction({ amountCents: 30_000 }),
        purchase({ amountCents: 80_000 }),
        transaction({ amountCents: 7000, status: 'expected' }),
        transaction({ amountCents: 7000, date: '2026-11-30' }),
      ],
      december,
    ),
  ).toEqual({
    expenseCents: 110_000,
    incomeCents: 90_000,
    surplusCents: -20_000,
  })
})
