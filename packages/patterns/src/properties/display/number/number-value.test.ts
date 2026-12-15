import { describe, expect, test } from 'bun:test'
import { parseNumberPropertyValue } from './number-value'

describe('parseNumberPropertyValue', () => {
  test('reads cents with the separators of the locale', () => {
    expect(
      parseNumberPropertyValue('R$ 1.234,5', {
        fractionDigits: 2,
        locale: 'pt-BR',
      }),
    ).toBe(123450)
    expect(
      parseNumberPropertyValue('1,234.56', { fractionDigits: 2, locale: 'en' }),
    ).toBe(123456)
  })

  test('reads whole numbers and refuses fractions for them', () => {
    expect(parseNumberPropertyValue('12', { locale: 'pt-BR' })).toBe(12)
    expect(parseNumberPropertyValue('1,5', { locale: 'pt-BR' })).toBeNaN()
  })

  test('returns null for empty text and NaN for text that is not a number', () => {
    expect(parseNumberPropertyValue('  ', { locale: 'pt-BR' })).toBeNull()
    expect(parseNumberPropertyValue('abc', { locale: 'pt-BR' })).toBeNaN()
  })
})
