import { describe, expect, test } from 'bun:test'
import { financialMonthOf } from './financial-month'

describe('financialMonthOf', () => {
  test('starts in the month of the day when the day has reached the start', () => {
    expect(financialMonthOf({ day: 28, month: 12, year: 2026 }, 5)).toEqual({
      end: { day: 4, month: 1, year: 2027 },
      start: { day: 5, month: 12, year: 2026 },
    })
    expect(financialMonthOf({ day: 5, month: 12, year: 2026 }, 5)).toEqual({
      end: { day: 4, month: 1, year: 2027 },
      start: { day: 5, month: 12, year: 2026 },
    })
  })

  test('starts in the month before when the day comes before the start', () => {
    expect(financialMonthOf({ day: 4, month: 1, year: 2027 }, 5)).toEqual({
      end: { day: 4, month: 1, year: 2027 },
      start: { day: 5, month: 12, year: 2026 },
    })
  })

  test('is the calendar month when it starts on day 1', () => {
    expect(financialMonthOf({ day: 15, month: 2, year: 2028 }, 1)).toEqual({
      end: { day: 29, month: 2, year: 2028 },
      start: { day: 1, month: 2, year: 2028 },
    })
  })

  test('ends on day 27 when it starts on day 28', () => {
    expect(financialMonthOf({ day: 28, month: 2, year: 2027 }, 28)).toEqual({
      end: { day: 27, month: 3, year: 2027 },
      start: { day: 28, month: 2, year: 2027 },
    })
  })

  test('reads a start day out of range as the nearest one it accepts', () => {
    expect(financialMonthOf({ day: 30, month: 1, year: 2027 }, 31)).toEqual({
      end: { day: 27, month: 2, year: 2027 },
      start: { day: 28, month: 1, year: 2027 },
    })
  })
})
