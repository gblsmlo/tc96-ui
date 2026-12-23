import { expect, test } from 'vitest'
import { transactionsOf } from '../../domain/entries.ts'
import type { NewEntry } from '../../domain/types.ts'
import { newEntry } from './fixtures.ts'

const made = (values: Partial<NewEntry>) =>
  transactionsOf(newEntry(values), {
    entryId: 'entry-1',
    idOf: (number) => `entry-1-${number}`,
    workspaceId: 'home',
  })

test('an entry of one time makes one transaction with what was filled in', () => {
  const [only, ...others] = made({ status: 'expected', tagIds: ['trip'] })
  expect(others).toEqual([])
  expect(only).toMatchObject({
    amountCents: 10_000,
    date: '2026-12-10',
    entryId: 'entry-1',
    id: 'entry-1-1',
    installment: null,
    recurring: false,
    status: 'expected',
    tagIds: ['trip'],
    workspaceId: 'home',
  })
  expect(only).not.toHaveProperty('repeat')
})

test('AC-8: the cents that do not divide go to the first installment', () => {
  const installments = made({
    accountId: null,
    amountCents: 10_000,
    cardId: 'card',
    date: '2026-11-30',
    repeat: { count: 3, type: 'installments' },
  })
  expect(installments.map(({ amountCents }) => amountCents)).toEqual([
    3334, 3333, 3333,
  ])
  expect(installments.map(({ date }) => date)).toEqual([
    '2026-11-30',
    '2026-12-30',
    '2027-01-30',
  ])
  expect(installments.map(({ installment }) => installment)).toEqual([
    { count: 3, number: 1 },
    { count: 3, number: 2 },
    { count: 3, number: 3 },
  ])
})

test.each([
  [349_900, 12],
  [100_001, 7],
  [5, 3],
  [99_999, 1],
])('AC-8: %i cents in %i installments add up to the total', (total, count) => {
  const installments = made({
    amountCents: total,
    repeat: { count, type: 'installments' },
  })
  expect(installments).toHaveLength(count)
  expect(
    installments.reduce((sum, { amountCents }) => sum + amountCents, 0),
  ).toBe(total)
})

test('AC-8: an entry of the 31st goes to the last day of a short month, then back', () => {
  const months = made({
    date: '2027-01-31',
    repeat: { count: 3, type: 'monthly' },
  })
  expect(months.map(({ date }) => date)).toEqual([
    '2027-01-31',
    '2027-02-28',
    '2027-03-31',
  ])
})

test('AC-8: a monthly entry repeats the amount, and only the first keeps its status', () => {
  const months = made({ repeat: { count: 4, type: 'monthly' } })
  expect(months.map(({ amountCents }) => amountCents)).toEqual([
    10_000, 10_000, 10_000, 10_000,
  ])
  expect(months.map(({ status }) => status)).toEqual([
    'settled',
    'expected',
    'expected',
    'expected',
  ])
  expect(
    months.every(({ installment, recurring }) => recurring && !installment),
  ).toBe(true)
})

test('a purchase on a card is always settled', () => {
  const months = made({
    accountId: null,
    cardId: 'card',
    repeat: { count: 3, type: 'monthly' },
    status: 'expected',
  })
  expect(new Set(months.map(({ status }) => status))).toEqual(
    new Set(['settled']),
  )
})
