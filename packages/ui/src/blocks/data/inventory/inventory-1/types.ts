import type {
  GridFormatProps,
  GridLoadLabels,
  GridLoadProps,
} from '../../shared/grid/types'

export type Inventory1Status = 'active' | 'archived' | 'draft'

export type Inventory1EditableField = 'price' | 'stock'

export type Inventory1ColumnId =
  | 'actions'
  | 'category'
  | 'price'
  | 'product'
  | 'status'
  | 'stock'
  | 'visible'

export interface Inventory1Product {
  category: string
  id: string
  name: string
  price: number
  sku: string
  status: Inventory1Status
  stock: number
  visible: boolean
}

export type Inventory1Draft = Partial<Record<Inventory1EditableField, number>>

export type Inventory1Drafts = Record<string, Inventory1Draft>

export type Inventory1CellErrors = Record<
  string,
  Partial<Record<Inventory1EditableField, string>>
>

export interface Inventory1RowAction {
  destructive?: boolean
  id: string
  label: string
}

export interface Inventory1Labels extends GridLoadLabels {
  addProduct: string
  allSaved: string
  allStatuses: string
  cellLabel: (column: string, value: string) => string
  changed: string
  clearFilters: string
  columns: Record<Inventory1ColumnId, string>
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
  statuses: Record<Inventory1Status, string>
  stockNegative: string
  stockNotInteger: string
  title: string
  toolbar: string
  unsavedChanges: (count: number) => string
  view: string
  viewWithFilters: (view: string, count: number) => string
  visibleFor: (product: string) => string
}

export type Inventory1LabelsOverride = Partial<
  Omit<Inventory1Labels, 'columns' | 'statuses'>
> & {
  columns?: Partial<Inventory1Labels['columns']>
  statuses?: Partial<Inventory1Labels['statuses']>
}

export interface Inventory1Props extends GridFormatProps, GridLoadProps {
  /** Server error messages by product id and field; the cell shows its message and is marked invalid. */
  cellErrors?: Inventory1CellErrors
  /** Extra classes merged into the root element. */
  className?: string
  /** Unsaved edits by product id; the grid shows the draft value and marks the cell as changed. */
  drafts?: Inventory1Drafts
  /** Texts the component shows; any key left out keeps its pt-BR default. */
  labels?: Inventory1LabelsOverride
  /** Stock at or below this number shows the low stock warning. */
  lowStockThreshold?: number
  /** Called when the user adds a record; Adicionar shows only when set. */
  onAdd?: () => void
  /** Called when the user discards the unsaved edits; the app clears `drafts`. */
  onDiscard?: () => void
  /** Called with the next unsaved edits whenever the user edits a cell. */
  onDraftsChange?: (drafts: Inventory1Drafts) => void
  /** Called with the action and the product when the user picks a row action. */
  onRowAction?: (actionId: string, productId: string) => void
  /** Called with the unsaved edits when the user saves; the app clears `drafts` when it is done. */
  onSave?: (drafts: Inventory1Drafts) => void
  /** Called with the product id and the new storefront visibility when the user toggles the switch. */
  onVisibleChange?: (productId: string, visible: boolean) => void
  /** Records per page. */
  pageSize?: number
  /** The products of the grid or table, already filtered and in display order. */
  products: Inventory1Product[]
  /** Actions of the row menu. */
  rowActions?: Inventory1RowAction[]
  /** A save is in flight; the save bar shows its pending state. */
  saving?: boolean
}
