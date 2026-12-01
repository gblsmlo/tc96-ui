import { describe, expect, it } from 'bun:test'
import { parseCents, parseWhole } from './money'

describe('parseCents', () => {
  it('reads pt-BR amounts as integer cents', () => {
    expect(parseCents('1.234,56')).toBe(123456)
    expect(parseCents('R$ 1.234,56')).toBe(123456)
    expect(parseCents('1234,5')).toBe(123450)
    expect(parseCents('1.234')).toBe(123400)
    expect(parseCents('1234')).toBe(123400)
    expect(parseCents('0,05')).toBe(5)
    expect(parseCents('0')).toBe(0)
  })

  it('returns null for an empty text', () => {
    expect(parseCents('')).toBeNull()
    expect(parseCents(null)).toBeNull()
    expect(parseCents('  ')).toBeNull()
    expect(parseCents('R$')).toBeNull()
  })

  it('rejects instead of guessing', () => {
    for (const text of [
      '-5',
      '-1,00',
      '0,001',
      '1,234',
      '0.123',
      '1.5',
      '1,234.56',
      '12.34',
      '1..000',
      'abc',
      '1e3',
      '1,2,3',
    ])
      expect(parseCents(text)).toBeNaN()
  })

  it('rejects values beyond the safe integer range', () => {
    expect(parseCents('90.071.992.547.409,92')).toBeNaN()
    expect(parseCents('9'.repeat(400))).toBeNaN()
  })
})

describe('parseWhole', () => {
  it('reads integer digits only', () => {
    expect(parseWhole('12')).toBe(12)
    expect(parseWhole(' 3 ')).toBe(3)
    expect(parseWhole('')).toBeNull()
    expect(parseWhole(null)).toBeNull()
  })

  it('rejects decimals, signs and huge values', () => {
    for (const text of ['1.5', '1,5', '-2', '1e3', 'abc', '9'.repeat(400)])
      expect(parseWhole(text)).toBeNaN()
  })
})
