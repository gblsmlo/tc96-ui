export type InventoryStatus = 'active' | 'archived' | 'draft'

export type InventoryEditableField = 'price' | 'stock'

export interface InventoryProduct {
  category: string
  id: string
  name: string
  price: number
  sku: string
  status: InventoryStatus
  stock: number
  visible: boolean
}

export type InventoryDraft = Partial<
  Pick<InventoryProduct, InventoryEditableField>
>

export type InventoryCellErrors = {
  readonly [F in InventoryEditableField]?: string
}

/** A product as `inventory1Definition` lists it: `price` and `stock` hold the unsaved draft when there is one, `saved` the stored values the cells compare against, `errors` the message a refused value gets. */
export interface InventoryRow extends InventoryProduct {
  readonly errors?: InventoryCellErrors
  /** The row opens the product (reports `open`) only when `true`. */
  readonly openable?: boolean
  readonly saved: Pick<InventoryProduct, InventoryEditableField>
}

export interface InventoryPriceFormat {
  format: (amount: number) => string
  parse: (text: string) => number | null
}

export interface InventoryFormat {
  /** Formats an amount in the currency of the screen, with two decimals. */
  readonly money: (amount: number) => string
  /** Formats a whole number. */
  readonly number: (amount: number) => string
  /** The text a price cell edits and how it reads back. */
  readonly price: InventoryPriceFormat
}

export interface InventoryPartsOptions {
  /** Number formats of the cells; `Inventory1` builds them from `currency` and `locale`. */
  readonly format: InventoryFormat
  /** Stock below this number shows the low stock warning. */
  readonly lowStockThreshold: number
  /** A save is in flight: the save bar shows its pending state. */
  readonly saving: boolean
  /** The search text the search field shows; without it the toolbar has no search field. */
  readonly search?: string
  /** Unsaved edits across every page; without it there is no save bar. */
  readonly unsavedCount?: number
}
