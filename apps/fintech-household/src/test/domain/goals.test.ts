import { expect, test } from 'vitest'
import { goalProgress } from '../../domain/goals.ts'
import type { Goal } from '../../domain/types.ts'

const today = '2026-12-23'

const goal = (savedCents: number, dueOn: string): Goal => ({
  contributions: [savedCents / 2, savedCents / 2].map((amountCents, index) => ({
    accountId: 'savings',
    amountCents,
    date: '2026-12-01',
    fromClosingMonth: null,
    id: String(index),
    personId: 'helena',
  })),
  dueOn,
  id: 'goal',
  name: 'Viagem',
  targetCents: 100_000,
  workspaceId: 'home',
})

test('AC-12: what is left is divided by the months to the due one, rounded up', () => {
  expect(goalProgress(goal(20_000, '2027-02-10'), today)).toEqual({
    monthlyNeededCents: 40_000,
    remainingCents: 80_000,
    savedCents: 20_000,
    status: 'active',
  })
  expect(
    goalProgress(goal(20_000, '2027-07-10'), today).monthlyNeededCents,
  ).toBe(11_429)
})

test('AC-12: due this month, today included, asks for the whole rest', () => {
  expect(goalProgress(goal(20_000, '2026-12-31'), today)).toMatchObject({
    monthlyNeededCents: 80_000,
    status: 'active',
  })
  expect(goalProgress(goal(20_000, today), today).status).toBe('active')
})

test('AC-12: past the date it is late and asks for the whole rest', () => {
  expect(goalProgress(goal(20_000, '2026-12-22'), today)).toMatchObject({
    monthlyNeededCents: 80_000,
    status: 'late',
  })
})

test('AC-12: reached, even past the date or above the target, it asks for nothing', () => {
  expect(goalProgress(goal(120_000, '2026-11-30'), today)).toEqual({
    monthlyNeededCents: 0,
    remainingCents: 0,
    savedCents: 120_000,
    status: 'reached',
  })
})
