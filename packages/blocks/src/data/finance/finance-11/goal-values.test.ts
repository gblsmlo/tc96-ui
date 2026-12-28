import { describe, expect, it } from 'bun:test'
import { savingsGoalRowOf, savingsGoalShareOf } from './goal-values'
import type { SavingsGoal } from './types'

const goal: SavingsGoal = {
  endsOn: '2027-07-01',
  id: 'trip',
  monthlyCents: 80_000,
  ownerId: null,
  savedCents: 240_000,
  state: 'on_time',
  targetCents: 800_000,
  title: 'Trip',
}

describe('savingsGoalRowOf', () => {
  it('derives what is left and never goes below zero', () => {
    expect(savingsGoalRowOf(goal).leftCents).toBe(560_000)
    expect(
      savingsGoalRowOf({ ...goal, savedCents: 900_000, state: 'reached' })
        .leftCents,
    ).toBe(0)
  })

  it('sets the booleans the actions read from the state', () => {
    expect(savingsGoalRowOf(goal)).toMatchObject({
      paused: false,
      reached: false,
    })
    expect(savingsGoalRowOf({ ...goal, state: 'paused' }).paused).toBe(true)
    expect(savingsGoalRowOf({ ...goal, state: 'reached' }).reached).toBe(true)
  })

  it('offers the actions only on a goal that says it can be edited', () => {
    expect(savingsGoalRowOf(goal).canEdit).toBe(false)
    expect(savingsGoalRowOf({ ...goal, canEdit: true }).canEdit).toBe(true)
  })

  it('opens a goal only when its record says so', () => {
    expect(savingsGoalRowOf(goal).canOpen).toBe(false)
    expect(savingsGoalRowOf({ ...goal, canOpen: true }).canOpen).toBe(true)
  })
})

describe('savingsGoalShareOf', () => {
  it('is saved over target, kept between nothing and the whole', () => {
    expect(savingsGoalShareOf(goal)).toBe(0.3)
    expect(savingsGoalShareOf({ savedCents: 900, targetCents: 800 })).toBe(1)
    expect(savingsGoalShareOf({ savedCents: 900, targetCents: 0 })).toBe(0)
  })
})
