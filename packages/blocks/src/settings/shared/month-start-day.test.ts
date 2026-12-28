import { describe, expect, test } from 'bun:test'
import { clampMonthStartDay, monthStartDays } from './month-start-day'

describe('monthStartDays', () => {
  test('lists the days from 1 to 28', () => {
    expect(monthStartDays).toHaveLength(28)
    expect(monthStartDays[0]).toBe(1)
    expect(monthStartDays.at(-1)).toBe(28)
  })
})

describe('clampMonthStartDay', () => {
  test('keeps a day from 1 to 28', () => {
    expect(clampMonthStartDay(1)).toBe(1)
    expect(clampMonthStartDay(28)).toBe(28)
  })

  test('brings any other value into the range', () => {
    expect(clampMonthStartDay(0)).toBe(1)
    expect(clampMonthStartDay(31)).toBe(28)
    expect(clampMonthStartDay(5.9)).toBe(5)
    expect(clampMonthStartDay(Number.NaN)).toBe(1)
  })
})
