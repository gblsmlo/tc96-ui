import type {
  TableFormatProps,
  TableLoadLabels,
  TableLoadProps,
} from '../shared/table/types'

export type InventoryStatus = 'active' | 'archived' | 'draft'

export type InventoryEditableField = 'price' | 'stock'

export type InventoryColumnId =
  | 'actions'
  | 'category'
  | 'price'
  | 'product'
  | 'status'
  | 'stock'
  | 'visible'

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

export type InventoryDraft = Partial<Record<InventoryEditableField, number>>

export type InventoryDrafts = Record<string, InventoryDraft>

export type InventoryCellErrors = Record<
  string,
  Partial<Record<InventoryEditableField, string>>
>

export interface InventoryRowAction {
  destructive?: boolean
  id: string
  label: string
}

export interface InventoryLabels extends TableLoadLabels {
  addProduct: string
  allSaved: string
  allStatuses: string
  cellLabel: (column: string, value: string) => string
  changed: string
  clearFilters: string
  columns: Record<InventoryColumnId, string>
  description: string
  discard: string
  empty: string
  emptyValue: string
  filters: string
  lowStock: string
  priceInvalid: string
  priceNegative: string
  rowActionsFor: (product: string) => string
  save: string
  search: string
  statusFilter: string
  statuses: Record<InventoryStatus, string>
  stockNegative: string
  stockNotInteger: string
  title: string
  toolbar: string
  unsavedChanges: (count: number) => string
  view: string
  viewWithFilters: (view: string, count: number) => string
  visibleFor: (product: string) => string
}

export type InventoryLabelsOverride = Partial<
  Omit<InventoryLabels, 'columns' | 'statuses'>
> & {
  columns?: Partial<InventoryLabels['columns']>
  statuses?: Partial<InventoryLabels['statuses']>
}

export interface InventoryProps extends TableFormatProps, TableLoadProps {
  /** Server error messages by product id and field; the cell shows its message and is marked invalid. */
  cellErrors?: InventoryCellErrors
  /** Extra classes merged into the root element. */
  className?: string
  /** Unsaved edits by product id; the table shows the draft value and marks the cell as changed. */
  drafts?: InventoryDrafts
  /** Texts the component shows; any key left out keeps its pt-BR default. */
  labels?: InventoryLabelsOverride
  /** Stock at or below this number shows the low stock warning. */
  lowStockThreshold?: number
  /** Called when the user adds a record; Adicionar shows only when set. */
  onAdd?: () => void
  /** Called when the user discards the unsaved edits; the app clears `drafts`. */
  onDiscard?: () => void
  /** Called with the next unsaved edits whenever the user edits a cell. */
  onDraftsChange?: (drafts: InventoryDrafts) => void
  /** Called with the action and the product when the user picks a row action. */
  onRowAction?: (actionId: string, productId: string) => void
  /** Called with the unsaved edits when the user saves; the app clears `drafts` when it is done. */
  onSave?: (drafts: InventoryDrafts) => void
  /** Called with the product id and the new storefront visibility when the user toggles the switch. */
  onVisibleChange?: (productId: string, visible: boolean) => void
  /** Records per page. */
  pageSize?: number
  /** The products of the table, already filtered and in display order. */
  products: InventoryProduct[]
  /** Actions of the row menu. */
  rowActions?: InventoryRowAction[]
  /** A save is in flight; the save bar shows its pending state. */
  saving?: boolean
}
