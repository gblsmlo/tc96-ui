import { describe, expect, it } from 'bun:test'
import { goalPlanByAmount, goalPlanByDate } from './goal-plan'

const today = '2026-12-26'

describe('goalPlanByDate', () => {
  it('splits what is missing over the months until the date, across the year', () => {
    expect(goalPlanByDate(600_000, today, '2027-06-15')).toEqual({
      endsOn: '2027-06-01',
      monthlyCents: 100_000,
      months: 6,
    })
  })

  it('rounds the month up, so the goal is not short at the end', () => {
    const plan = goalPlanByDate(100_000, today, '2027-03-01')
    expect(plan?.monthlyCents).toBe(33_334)
  })

  it('has no plan for this month or the ones before', () => {
    expect(goalPlanByDate(100_000, today, '2026-12-31')).toBeNull()
    expect(goalPlanByDate(100_000, today, '2026-01-01')).toBeNull()
  })
})

describe('goalPlanByAmount', () => {
  it('counts the months that the amount needs, the last one partial', () => {
    expect(goalPlanByAmount(100_000, today, 30_000)).toEqual({
      endsOn: '2027-04-01',
      monthlyCents: 30_000,
      months: 4,
    })
  })

  it('has no plan without an amount', () => {
    expect(goalPlanByAmount(100_000, today, 0)).toBeNull()
  })
})
