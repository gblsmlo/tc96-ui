import { describe, expect, test } from 'bun:test'
import {
  createInventoryFormat,
  createPriceFormat,
  inventoryRowOf,
  parseStock,
} from './edit-values'
import type { InventoryProduct } from './types'

const product: InventoryProduct = {
  category: 'Vestuário',
  id: 'p1',
  name: 'Camiseta',
  price: 28,
  sku: 'VES-1042',
  status: 'active',
  stock: 320,
  visible: true,
}

describe('createPriceFormat', () => {
  test('formats with the locale decimal separator and no grouping', () => {
    const format = createPriceFormat('pt-BR')
    expect(format.format(1234.5)).toBe('1234,50')
  })

  test('parses the locale separator and the dot', () => {
    const format = createPriceFormat('pt-BR')
    expect(format.parse('24,90')).toBe(24.9)
    expect(format.parse('24.90')).toBe(24.9)
    expect(format.parse('-3')).toBe(-3)
    expect(format.parse('abc')).toBeNull()
    expect(format.parse('')).toBeNull()
  })

  test('reads en-US decimals', () => {
    expect(createPriceFormat('en-US').parse('19.99')).toBe(19.99)
  })
})

describe('parseStock', () => {
  test('accepts integers only', () => {
    expect(parseStock(' 12 ')).toBe(12)
    expect(parseStock('-2')).toBe(-2)
    expect(parseStock('1,5')).toBeNull()
  })
})

describe('createInventoryFormat', () => {
  test('formats money with two decimals and stock as a whole number', () => {
    const format = createInventoryFormat('BRL', 'pt-BR')
    expect(format.money(89.9)).toBe('R$\u00a089,90')
    expect(format.number(1320)).toBe('1.320')
  })
})

describe('inventoryRowOf', () => {
  test('lays the draft over the product and keeps the stored values', () => {
    const row = inventoryRowOf(product, { price: 30 }, { stock: 'Erro' })
    expect(row.price).toBe(30)
    expect(row.stock).toBe(320)
    expect(row.saved).toEqual({ price: 28, stock: 320 })
    expect(row.errors).toEqual({ stock: 'Erro' })
  })
})
