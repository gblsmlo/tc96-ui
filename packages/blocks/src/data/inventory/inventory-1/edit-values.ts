import { formatAmount } from '@tc96/core/helpers/format'
import type {
  InventoryCellErrors,
  InventoryDraft,
  InventoryFormat,
  InventoryPriceFormat,
  InventoryProduct,
  InventoryRow,
} from './types'

export function createPriceFormat(locale: string): InventoryPriceFormat {
  const decimal = new Intl.NumberFormat(locale, {
    maximumFractionDigits: 2,
    minimumFractionDigits: 2,
    useGrouping: false,
  })
  const separator =
    decimal.formatToParts(1.5).find((part) => part.type === 'decimal')?.value ??
    '.'
  return {
    format: (amount) => decimal.format(amount),
    parse: (text) => {
      const normalized = text.trim().replaceAll(separator, '.')
      if (!/^-?\d+(\.\d+)?$/.test(normalized)) return null
      return Number(normalized)
    },
  }
}

export function parseStock(text: string): number | null {
  const normalized = text.trim()
  if (!/^-?\d+$/.test(normalized)) return null
  return Number(normalized)
}

/** The number formats the cells read from `options.format`. */
export function createInventoryFormat(
  currency: string,
  locale: string,
): InventoryFormat {
  return {
    money: (amount) =>
      formatAmount(amount, {
        currency,
        locale,
        maximumFractionDigits: 2,
        minimumFractionDigits: 2,
        style: 'currency',
      }),
    number: (amount) =>
      formatAmount(amount, {
        locale,
        maximumFractionDigits: 0,
        minimumFractionDigits: 0,
        style: 'decimal',
      }),
    price: createPriceFormat(locale),
  }
}

/** The row of a product: the draft over the stored values, the stored values as `saved`, and the errors of the refused edits. */
export function inventoryRowOf(
  product: InventoryProduct,
  draft?: InventoryDraft,
  errors?: InventoryCellErrors,
): InventoryRow {
  return {
    ...product,
    ...draft,
    errors,
    saved: { price: product.price, stock: product.stock },
  }
}
