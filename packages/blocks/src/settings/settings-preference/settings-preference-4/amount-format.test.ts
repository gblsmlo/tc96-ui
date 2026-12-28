import { describe, expect, test } from 'bun:test'
import { amountFormats, formatAmountAs } from './amount-format'

const brl = { currency: 'BRL', locale: 'pt-BR' }

describe('formatAmountAs', () => {
  test('writes the separators of the format', () => {
    expect(formatAmountAs(1234567.89, 'dot-comma', brl)).toBe(
      'R$\u00A01.234.567,89',
    )
    expect(formatAmountAs(1234567.89, 'comma-dot', brl)).toBe(
      'R$\u00A01,234,567.89',
    )
    expect(formatAmountAs(1234567.89, 'space-comma', brl)).toBe(
      'R$\u00A01\u00A0234\u00A0567,89',
    )
  })

  test('keeps the separators whatever the locale writes', () => {
    const usd = { currency: 'USD', locale: 'en-US' }

    expect(formatAmountAs(1234.5, 'dot-comma', usd)).toBe('$1.234,50')
    expect(formatAmountAs(1234.5, 'comma-dot', usd)).toBe('$1,234.50')
  })

  test('keeps the sign and a number with no currency', () => {
    expect(formatAmountAs(-150, 'dot-comma', brl)).toBe('-R$\u00A0150,00')
    expect(
      formatAmountAs(1234567.89, 'space-comma', {
        locale: 'pt-BR',
        style: 'decimal',
      }),
    ).toBe('1\u00A0234\u00A0567,89')
  })

  test('lists every format once', () => {
    expect([...amountFormats].sort()).toEqual([
      'comma-dot',
      'dot-comma',
      'space-comma',
    ])
  })
})
