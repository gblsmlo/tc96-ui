import type {
  TableFormatProps,
  TableLoadLabels,
  TableLoadProps,
} from '../../shared/table/types'

export type Inventory2Status = 'active' | 'archived' | 'draft'

export type Inventory2EditableField = 'price' | 'stock'

export type Inventory2ColumnId =
  | 'actions'
  | 'category'
  | 'price'
  | 'product'
  | 'status'
  | 'stock'
  | 'visible'

export interface Inventory2Product {
  category: string
  id: string
  name: string
  price: number
  sku: string
  status: Inventory2Status
  stock: number
  visible: boolean
}

export type Inventory2Draft = Partial<Record<Inventory2EditableField, number>>

export type Inventory2Drafts = Record<string, Inventory2Draft>

export type Inventory2CellErrors = Record<
  string,
  Partial<Record<Inventory2EditableField, string>>
>

export interface Inventory2RowAction {
  destructive?: boolean
  id: string
  label: string
}

export interface Inventory2Labels extends TableLoadLabels {
  addProduct: string
  allSaved: string
  allStatuses: string
  cellLabel: (column: string, value: string) => string
  changed: string
  clearFilters: string
  columns: Record<Inventory2ColumnId, string>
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
  statuses: Record<Inventory2Status, string>
  stockNegative: string
  stockNotInteger: string
  title: string
  toolbar: string
  unsavedChanges: (count: number) => string
  view: string
  viewWithFilters: (view: string, count: number) => string
  visibleFor: (product: string) => string
}

export type Inventory2LabelsOverride = Partial<
  Omit<Inventory2Labels, 'columns' | 'statuses'>
> & {
  columns?: Partial<Inventory2Labels['columns']>
  statuses?: Partial<Inventory2Labels['statuses']>
}

export interface Inventory2Props extends TableFormatProps, TableLoadProps {
  /** Server error messages by product id and field; the cell shows its message and is marked invalid. */
  cellErrors?: Inventory2CellErrors
  /** Extra classes merged into the root element. */
  className?: string
  /** Unsaved edits by product id; the grid shows the draft value and marks the cell as changed. */
  drafts?: Inventory2Drafts
  /** Texts the component shows; any key left out keeps its pt-BR default. */
  labels?: Inventory2LabelsOverride
  /** Stock at or below this number shows the low stock warning. */
  lowStockThreshold?: number
  /** Called when the user adds a record; Adicionar shows only when set. */
  onAdd?: () => void
  /** Called when the user discards the unsaved edits; the app clears `drafts`. */
  onDiscard?: () => void
  /** Called with the next unsaved edits whenever the user edits a cell. */
  onDraftsChange?: (drafts: Inventory2Drafts) => void
  /** Called with the action and the product when the user picks a row action. */
  onRowAction?: (actionId: string, productId: string) => void
  /** Called with the unsaved edits when the user saves; the app clears `drafts` when it is done. */
  onSave?: (drafts: Inventory2Drafts) => void
  /** Called with the product id and the new storefront visibility when the user toggles the switch. */
  onVisibleChange?: (productId: string, visible: boolean) => void
  /** Records per page. */
  pageSize?: number
  /** The products of the grid or table, already filtered and in display order. */
  products: Inventory2Product[]
  /** Actions of the row menu. */
  rowActions?: Inventory2RowAction[]
  /** A save is in flight; the save bar shows its pending state. */
  saving?: boolean
}
