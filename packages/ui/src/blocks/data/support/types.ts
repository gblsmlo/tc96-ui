import type { DataPriority } from '../shared/properties/data-priority'
import type { DataOptionAppearance } from '../shared/properties/types'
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
} from '../shared/table/types'

export type SupportQueue =
  | 'authentication'
  | 'billing'
  | 'integrations'
  | 'platform'

export type SupportPriority = DataPriority

export type SupportStatus = 'open' | 'pending' | 'resolved'

export type SupportSlaTone = 'breached' | 'closed' | 'healthy' | 'warning'

export type SupportDensity =
  | 'compact'
  | 'extra-tall'
  | 'medium'
  | 'short'
  | 'tall'

export type SupportTicketToggleColumnId =
  | 'priority'
  | 'queue'
  | 'requester'
  | 'sla'
  | 'status'

export type SupportTicketColumnId =
  | SupportTicketToggleColumnId
  | 'actions'
  | 'ticket'

export type SupportTicketSortKey = Exclude<SupportTicketColumnId, 'actions'>

export type SupportPerson = TablePerson

export interface SupportRequester {
  company: string
  imageUrl?: string
  name: string
}

export interface SupportSla {
  caption: string
  dueInMinutes: number | null
  label: string
  tone: SupportSlaTone
}

export interface SupportTicket {
  code: string
  id: string
  opened: string
  ownerId: string | null
  priority: SupportPriority
  queue: SupportQueue
  requester: SupportRequester
  sla: SupportSla
  status: SupportStatus
  title: string
}

export interface SupportRowAction {
  destructive?: boolean
  id: string
  label: string
}

export type SupportView = TableView

export type SupportTicketSort = TableSort<SupportTicketSortKey>

export type SupportTicketColumnVisibility =
  TableColumnVisibility<SupportTicketToggleColumnId>

export interface SupportTicketsLabels extends TableLoadLabels, TableViewLabels {
  allQueues: string
  allStatuses: string
  assignOwner: string
  clearFilters: string
  clearSelection: string
  columns: Record<SupportTicketColumnId, string>
  columnsMenu: string
  create: string
  density: string
  densities: Record<SupportDensity, string>
  clearSort: string
  sortOption: (column: string, direction: 'asc' | 'desc') => string
  filterCount: (label: string, count: number) => string
  display: string
  empty: string
  export: string
  filters: string
  newStatus: string
  owner: string
  priorities: Record<SupportPriority, string>
  queue: string
  queues: Record<SupportQueue, string>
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
  statuses: Record<SupportStatus, string>
  summary: (visible: number, unassigned: number, nearSla: number) => string
  title: string
  toolbar: string
  updateStatus: string
}

export type SupportTicketsLabelsOverride = Partial<
  Omit<
    SupportTicketsLabels,
    'columns' | 'densities' | 'priorities' | 'queues' | 'statuses'
  >
> & {
  columns?: Partial<SupportTicketsLabels['columns']>
  densities?: Partial<SupportTicketsLabels['densities']>
  priorities?: Partial<SupportTicketsLabels['priorities']>
  queues?: Partial<SupportTicketsLabels['queues']>
  statuses?: Partial<SupportTicketsLabels['statuses']>
}

export interface SupportTicketsProps
  extends TableFormatProps,
    TableLoadProps,
    TableViewProps {
  /** Merged into the root classes. */
  className?: string
  /**
   * Controls the visible columns; a column is hidden only when its value is
   * `false`.
   */
  columnVisibility?: SupportTicketColumnVisibility
  /** Row height. */
  density?: SupportDensity
  /**
   * Overrides the texts of the block; `columns`, `priorities`, `queues` and
   * `statuses` merge key by key. Keep the object stable, because the columns
   * are rebuilt when it changes.
   */
  labels?: SupportTicketsLabelsOverride
  /**
   * Called by an owner of Atribuir responsável; the item renders only with it
   * and at least one owner.
   */
  onAssignOwner?: (ticketIds: string[], ownerId: string) => void
  /** Called once per change, from Exibição > Colunas. */
  onColumnVisibilityChange?: (visibility: SupportTicketColumnVisibility) => void
  /** Renders the Novo chamado button. */
  onCreate?: () => void
  /**
   * With it, `density` is controlled and Exibição > Altura das linhas reports
   * here.
   */
  onDensityChange?: (density: SupportDensity) => void
  /** Renders the Exportar CSV button. */
  onExport?: () => void
  /** Called by the footer selector; the page goes back to the first. */
  onPageSizeChange?: (pageSize: number) => void
  /** Called by the queue filter and by Limpar filtros. */
  onQueueChange?: (queue: SupportQueue | null) => void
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
  onSortChange?: (sort: SupportTicketSort | null) => void
  /** Called by the status filter and by Limpar filtros. */
  onStatusChange?: (status: SupportStatus | null) => void
  /** Called by a status of Atualizar status; the item renders only with it. */
  onStatusUpdate?: (ticketIds: string[], status: SupportStatus) => void
  /** The items of the Atribuir responsável submenu of the `ActionBar`. */
  owners?: SupportPerson[]
  /** Controls the rows per page. */
  pageSize?: number
  /** The options of Linhas por página. */
  pageSizeOptions?: readonly number[]
  /** Controls the queue filter of Exibição > Fila; `null` is Todas as filas. */
  queue?: SupportQueue | null
  /** The items of the row menu. */
  rowActions?: SupportRowAction[]
  /** Controls the search text; without it the table keeps it. */
  search?: string
  /** Controls the selected ticket ids. */
  selectedIds?: string[]
  /** Controls the sort. */
  sort?: SupportTicketSort | null
  /**
   * Controls the status filter of Exibição > Status; `null` is Todos os status.
   */
  status?: SupportStatus | null
  /** The rows. Keep the array stable between renders. */
  tickets: SupportTicket[]
}

export type SupportRuleIcon = 'alert' | 'clock' | 'people' | 'sliders' | 'tag'

export interface SupportScope {
  label: string
  tone?: DataOptionAppearance['tone']
}

export type SupportRuleColumnId =
  | 'actions'
  | 'condition'
  | 'drag'
  | 'effect'
  | 'enabled'
  | 'matches'
  | 'rank'
  | 'rule'
  | 'scope'

export interface SupportRule {
  condition: string
  description: string
  effect: string
  enabled: boolean
  icon: SupportRuleIcon
  id: string
  matches: number
  name: string
  scope: SupportScope
}

export interface SupportRuleMove {
  fromIndex: number
  overRuleId: string
  ruleId: string
  toIndex: number
}

export interface SupportRulesLabels extends TableLoadLabels {
  columns: Record<SupportRuleColumnId, string>
  dragCancel: (rule: string) => string
  dragDrop: (rule: string, position: number, total: number) => string
  dragHandle: (rule: string) => string
  dragInstructions: string
  dragOver: (rule: string, position: number, total: number) => string
  dragStart: (rule: string, position: number, total: number) => string
  empty: string
  enabledFor: (rule: string) => string
  matchesIn: (matches: string) => string
  period: string
  resetOrder: string
  rowActionsFor: (rule: string) => string
  summary: (active: number, matches: string) => string
  title: string
  toolbar: string
}

export type SupportRulesLabelsOverride = Partial<
  Omit<SupportRulesLabels, 'columns'>
> & {
  columns?: Partial<SupportRulesLabels['columns']>
}

export interface SupportRulesProps extends TableFormatProps, TableLoadProps {
  /** Merged into the root classes. */
  className?: string
  /** Overrides the texts of the block; `columns` merges key by key. */
  labels?: SupportRulesLabelsOverride
  /** Called by the switch; without it the switch is disabled. */
  onEnabledChange?: (ruleId: string, enabled: boolean) => void
  /**
   * Restaurar ordem renders in the toolbar only with it, and not while
   * `pending` or `error`.
   */
  onResetOrder?: () => void
  /** Called when `rowActions` changes. */
  onRowAction?: (actionId: string, ruleId: string) => void
  /**
   * Called once per drop with `{ ruleId, fromIndex, toIndex, overRuleId }`; a
   * cancelled drag reports nothing. Without it the handles render disabled.
   */
  onRuleMove?: (move: SupportRuleMove) => void
  /** Enables Restaurar ordem. */
  orderChanged?: boolean
  /** The row menu renders only with both. */
  rowActions?: SupportRowAction[]
  /**
   * The rules in evaluation order. The position column is the index plus one.
   */
  rules: SupportRule[]
}

export type SupportProps =
  | ({
      /** What the block lists: the ticket queue or the routing rules. */
      context: 'tickets'
    } & SupportTicketsProps)
  | ({
      /** What the block lists: the ticket queue or the routing rules. */
      context: 'rules'
    } & SupportRulesProps)
