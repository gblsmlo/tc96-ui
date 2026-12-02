import type { DataPriority } from '../../shared/properties/data-priority'
import type {
  TableColumnVisibility,
  TableFormatProps,
  TableLoadLabels,
  TableLoadProps,
  TablePerson,
  TableSort,
  TableView,
  TableViewLabels,
  TableViewProps,
} from '../../shared/table/types'

export type Support2Queue =
  | 'authentication'
  | 'billing'
  | 'integrations'
  | 'platform'

export type Support2Priority = DataPriority

export type Support2Status = 'open' | 'pending' | 'resolved'

export type Support2SlaTone = 'breached' | 'closed' | 'healthy' | 'warning'

export type Support2Density =
  | 'compact'
  | 'extra-tall'
  | 'medium'
  | 'short'
  | 'tall'

export type Support2ToggleColumnId =
  | 'priority'
  | 'queue'
  | 'requester'
  | 'sla'
  | 'status'

export type Support2ColumnId = Support2ToggleColumnId | 'actions' | 'ticket'

export type Support2SortKey = Exclude<Support2ColumnId, 'actions'>

export type Support2Person = TablePerson

export interface Support2Requester {
  company: string
  imageUrl?: string
  name: string
}

export interface Support2Sla {
  caption: string
  dueInMinutes: number | null
  label: string
  tone: Support2SlaTone
}

export interface Support2Ticket {
  code: string
  id: string
  opened: string
  ownerId: string | null
  priority: Support2Priority
  queue: Support2Queue
  requester: Support2Requester
  sla: Support2Sla
  status: Support2Status
  title: string
}

export interface Support2RowAction {
  destructive?: boolean
  id: string
  label: string
}

export type Support2View = TableView

export type Support2Sort = TableSort<Support2SortKey>

export type Support2ColumnVisibility =
  TableColumnVisibility<Support2ToggleColumnId>

export interface Support2Labels extends TableLoadLabels, TableViewLabels {
  allQueues: string
  allStatuses: string
  assignOwner: string
  clearFilters: string
  clearSelection: string
  columns: Record<Support2ColumnId, string>
  columnsMenu: string
  create: string
  density: string
  densities: Record<Support2Density, string>
  clearSort: string
  sortOption: (column: string, direction: 'asc' | 'desc') => string
  filterCount: (label: string, count: number) => string
  display: string
  empty: string
  export: string
  filters: string
  newStatus: string
  owner: string
  priorities: Record<Support2Priority, string>
  queue: string
  queues: Record<Support2Queue, string>
  rowActionsFor: (ticket: string) => string
  rowsPerPage: string
  saveView: string
  search: string
  selectAll: string
  selectedCount: (count: number) => string
  selectionActions: string
  selectTicket: (ticket: string) => string
  sortBy: string
  status: string
  statuses: Record<Support2Status, string>
  summary: (visible: number, unassigned: number, nearSla: number) => string
  title: string
  toolbar: string
  updateStatus: string
}

export type Support2LabelsOverride = Partial<
  Omit<
    Support2Labels,
    'columns' | 'densities' | 'priorities' | 'queues' | 'statuses'
  >
> & {
  columns?: Partial<Support2Labels['columns']>
  densities?: Partial<Support2Labels['densities']>
  priorities?: Partial<Support2Labels['priorities']>
  queues?: Partial<Support2Labels['queues']>
  statuses?: Partial<Support2Labels['statuses']>
}

export interface Support2Props
  extends TableFormatProps,
    TableLoadProps,
    TableViewProps {
  /** Merged into the root classes. */
  className?: string
  /**
   * Controls the visible columns; a column is hidden only when its value is
   * `false`.
   */
  columnVisibility?: Support2ColumnVisibility
  /** Row height. */
  density?: Support2Density
  /**
   * Overrides the texts of the block; `columns`, `priorities`, `queues` and
   * `statuses` merge key by key. Keep the object stable, because the columns
   * are rebuilt when it changes.
   */
  labels?: Support2LabelsOverride
  /**
   * Called by an owner of Atribuir responsável; the item renders only with it
   * and at least one owner.
   */
  onAssignOwner?: (ticketIds: string[], ownerId: string) => void
  /** Called once per change, from Exibição > Colunas. */
  onColumnVisibilityChange?: (visibility: Support2ColumnVisibility) => void
  /** Renders the Novo chamado button. */
  onCreate?: () => void
  /**
   * With it, `density` is controlled and Exibição > Altura das linhas reports
   * here.
   */
  onDensityChange?: (density: Support2Density) => void
  /** Renders the Exportar CSV button. */
  onExport?: () => void
  /** Called by the footer selector; the page goes back to the first. */
  onPageSizeChange?: (pageSize: number) => void
  /** Called by the queue filter and by Limpar filtros. */
  onQueueChange?: (queue: Support2Queue | null) => void
  /** The row menu column renders only with it and a non-empty `rowActions`. */
  onRowAction?: (actionId: string, ticketId: string) => void
  /** Renders Salvar visão at the end of Exibição. */
  onSaveView?: () => void
  /** Called on every keystroke of the search. */
  onSearchChange?: (search: string) => void
  /** Called on every selection change, Limpar seleção included. */
  onSelectedIdsChange?: (ticketIds: string[]) => void
  /**
   * Called once per sort change, from Exibição > Ordenação; the table has no
   * column menu.
   */
  onSortChange?: (sort: Support2Sort | null) => void
  /** Called by the status filter and by Limpar filtros. */
  onStatusChange?: (status: Support2Status | null) => void
  /** Called by a status of Atualizar status; the item renders only with it. */
  onStatusUpdate?: (ticketIds: string[], status: Support2Status) => void
  /** The items of the Atribuir responsável submenu of the `ActionBar`. */
  owners?: Support2Person[]
  /** Controls the rows per page. */
  pageSize?: number
  /** The options of Linhas por página. */
  pageSizeOptions?: readonly number[]
  /** Controls the queue filter of Exibição > Fila; `null` is Todas as filas. */
  queue?: Support2Queue | null
  /** The items of the row menu. */
  rowActions?: Support2RowAction[]
  /** Controls the search text; without it the table keeps it. */
  search?: string
  /** Controls the selected ticket ids. */
  selectedIds?: string[]
  /** Controls the sort. */
  sort?: Support2Sort | null
  /**
   * Controls the status filter of Exibição > Status; `null` is Todos os status.
   */
  status?: Support2Status | null
  /** The rows. Keep the array stable between renders. */
  tickets: Support2Ticket[]
}
