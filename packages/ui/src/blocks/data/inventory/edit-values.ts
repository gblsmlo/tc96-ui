import type {
  InventoryDraft,
  InventoryDrafts,
  InventoryEditableField,
  InventoryProduct,
} from './types'

export interface InventoryPriceFormat {
  format: (amount: number) => string
  parse: (text: string) => number | null
}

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

export function draftCount(drafts: InventoryDrafts): number {
  return Object.values(drafts).reduce(
    (total, draft) => total + Object.keys(draft).length,
    0,
  )
}

export function applyDraft(
  drafts: InventoryDrafts,
  product: InventoryProduct,
  field: InventoryEditableField,
  value: number,
): InventoryDrafts {
  const { [field]: _previous, ...rest } = drafts[product.id] ?? {}
  const draft: InventoryDraft =
    value === product[field] ? rest : { ...rest, [field]: value }
  const { [product.id]: _row, ...others } = drafts
  return Object.keys(draft).length > 0
    ? { ...others, [product.id]: draft }
    : others
}
