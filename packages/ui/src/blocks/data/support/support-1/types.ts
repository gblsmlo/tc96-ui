import type {
  GridColumnVisibility,
  GridFormatProps,
  GridLoadLabels,
  GridLoadProps,
  GridPerson,
  GridSort,
  GridView,
  GridViewLabels,
  GridViewProps,
} from '../../shared/grid/types'
import type { DataPriority } from '../../shared/properties/data-priority'

export type Support1Queue =
  | 'authentication'
  | 'billing'
  | 'integrations'
  | 'platform'

export type Support1Priority = DataPriority

export type Support1Status = 'open' | 'pending' | 'resolved'

export type Support1SlaTone = 'breached' | 'closed' | 'healthy' | 'warning'

export type Support1Density =
  | 'compact'
  | 'extra-tall'
  | 'medium'
  | 'short'
  | 'tall'

export type Support1ToggleColumnId =
  | 'priority'
  | 'queue'
  | 'requester'
  | 'sla'
  | 'status'

export type Support1ColumnId = Support1ToggleColumnId | 'actions' | 'ticket'

export type Support1SortKey = Exclude<Support1ColumnId, 'actions'>

export type Support1Person = GridPerson

export interface Support1Requester {
  company: string
  imageUrl?: string
  name: string
}

export interface Support1Sla {
  caption: string
  dueInMinutes: number | null
  label: string
  tone: Support1SlaTone
}

export interface Support1Ticket {
  code: string
  id: string
  opened: string
  ownerId: string | null
  priority: Support1Priority
  queue: Support1Queue
  requester: Support1Requester
  sla: Support1Sla
  status: Support1Status
  title: string
}

export interface Support1RowAction {
  destructive?: boolean
  id: string
  label: string
}

export type Support1View = GridView

export type Support1Sort = GridSort<Support1SortKey>

export type Support1ColumnVisibility =
  GridColumnVisibility<Support1ToggleColumnId>

export interface Support1Labels extends GridLoadLabels, GridViewLabels {
  allQueues: string
  allStatuses: string
  assignOwner: string
  clearFilters: string
  clearSelection: string
  columns: Record<Support1ColumnId, string>
  columnsMenu: string
  create: string
  density: string
  densities: Record<Support1Density, string>
  clearSort: string
  sortOption: (column: string, direction: 'asc' | 'desc') => string
  filterCount: (label: string, count: number) => string
  display: string
  empty: string
  export: string
  filters: string
  newStatus: string
  owner: string
  priorities: Record<Support1Priority, string>
  queue: string
  queues: Record<Support1Queue, string>
  rowActionsFor: (ticket: string) => string
  rowsPerPage: string
  saveView: string
  selectAll: string
  selectedCount: (count: number) => string
  selectionActions: string
  selectTicket: (ticket: string) => string
  sortBy: string
  status: string
  statuses: Record<Support1Status, string>
  summary: (visible: number, unassigned: number, nearSla: number) => string
  title: string
  toolbar: string
  updateStatus: string
}

export type Support1LabelsOverride = Partial<
  Omit<
    Support1Labels,
    'columns' | 'densities' | 'priorities' | 'queues' | 'statuses'
  >
> & {
  columns?: Partial<Support1Labels['columns']>
  densities?: Partial<Support1Labels['densities']>
  priorities?: Partial<Support1Labels['priorities']>
  queues?: Partial<Support1Labels['queues']>
  statuses?: Partial<Support1Labels['statuses']>
}

export interface Support1Props
  extends GridFormatProps,
    GridLoadProps,
    GridViewProps {
  /** Merged into the root classes. */
  className?: string
  /**
   * Controls the visible columns; a column is hidden only when its value is
   * `false`.
   */
  columnVisibility?: Support1ColumnVisibility
  /** Row height. */
  density?: Support1Density
  /**
   * Overrides the texts of the block; `columns`, `priorities`, `queues` and
   * `statuses` merge key by key. Keep the object stable, because the columns
   * are rebuilt when it changes.
   */
  labels?: Support1LabelsOverride
  /**
   * Called by an owner of Atribuir responsável; the item renders only with it
   * and at least one owner.
   */
  onAssignOwner?: (ticketIds: string[], ownerId: string) => void
  /** Called once per change, from Exibição > Colunas or from a column menu. */
  onColumnVisibilityChange?: (visibility: Support1ColumnVisibility) => void
  /** Renders the Novo chamado button. */
  onCreate?: () => void
  /**
   * With it, `density` is controlled and Exibição > Altura das linhas reports
   * here.
   */
  onDensityChange?: (density: Support1Density) => void
  /** Renders the Exportar CSV button. */
  onExport?: () => void
  /** Called by the footer selector; the page goes back to the first. */
  onPageSizeChange?: (pageSize: number) => void
  /** Called by the queue filter and by Limpar filtros. */
  onQueueChange?: (queue: Support1Queue | null) => void
  /** The row menu column renders only with it and a non-empty `rowActions`. */
  onRowAction?: (actionId: string, ticketId: string) => void
  /** Renders Salvar visão at the end of Exibição. */
  onSaveView?: () => void
  /** Called on every selection change, Limpar seleção included. */
  onSelectedIdsChange?: (ticketIds: string[]) => void
  /**
   * Called once per sort change, from Exibição > Ordenação or from a column
   * menu.
   */
  onSortChange?: (sort: Support1Sort | null) => void
  /** Called by the status filter and by Limpar filtros. */
  onStatusChange?: (status: Support1Status | null) => void
  /** Called by a status of Atualizar status; the item renders only with it. */
  onStatusUpdate?: (ticketIds: string[], status: Support1Status) => void
  /** The items of the Atribuir responsável submenu of the `ActionBar`. */
  owners?: Support1Person[]
  /** Controls the rows per page. */
  pageSize?: number
  /** The options of Linhas por página. */
  pageSizeOptions?: readonly number[]
  /** Controls the queue filter of Exibição > Fila; `null` is Todas as filas. */
  queue?: Support1Queue | null
  /** The items of the row menu. */
  rowActions?: Support1RowAction[]
  /** Controls the selected ticket ids. */
  selectedIds?: string[]
  /** Controls the sort. */
  sort?: Support1Sort | null
  /**
   * Controls the status filter of Exibição > Status; `null` is Todos os status.
   */
  status?: Support1Status | null
  /** The rows. Keep the array stable between renders. */
  tickets: Support1Ticket[]
}
