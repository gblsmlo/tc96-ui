import { describe, expect, it } from 'bun:test'
import { creditCardUsageOf } from './finance-8-usage'

describe('creditCardUsageOf', () => {
  it('leaves the limit less what is in use', () => {
    expect(
      creditCardUsageOf({ limitCents: 800_000, usedCents: 320_000 }),
    ).toEqual({ availableCents: 480_000, level: 'ok' })
  })

  it('is near the limit from 80% of it up to the whole of it', () => {
    const levelAt = (usedCents: number) =>
      creditCardUsageOf({ limitCents: 100_000, usedCents }).level
    expect(levelAt(79_999)).toBe('ok')
    expect(levelAt(80_000)).toBe('near')
    expect(levelAt(100_000)).toBe('near')
  })

  it('is over the limit above it, with nothing left', () => {
    expect(
      creditCardUsageOf({ limitCents: 100_000, usedCents: 100_001 }),
    ).toEqual({ availableCents: 0, level: 'over' })
  })

  it('reads a card with no limit as fine until it holds a purchase', () => {
    expect(creditCardUsageOf({ limitCents: 0, usedCents: 0 }).level).toBe('ok')
    expect(creditCardUsageOf({ limitCents: 0, usedCents: 1 }).level).toBe(
      'over',
    )
  })
})
