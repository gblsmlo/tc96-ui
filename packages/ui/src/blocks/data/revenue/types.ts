import type { DataGridConditionFilterLabels } from '@tc96/ui/patterns/data-grid/components/data-grid-condition-filters'
import type {
  DataGridCondition,
  DataGridConditionOperator,
} from '@tc96/ui/patterns/data-grid/lib/data-grid-conditions'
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

export type RevenueRenewalsSegment = 'enterprise' | 'mid-market' | 'scale'

export type RevenueRenewalsStage =
  | 'commercial-review'
  | 'legal-review'
  | 'preparing'
  | 'signed'

export type RevenueRenewalsRisk = 'critical' | 'high' | 'low' | 'medium'

export type RevenueRenewalsHealth = 'at-risk' | 'healthy' | 'watchlist'

export type RevenueRenewalsUrgency = 'later' | 'overdue' | 'soon'

export type RevenueRenewalsDensity =
  | 'compact'
  | 'extra-tall'
  | 'medium'
  | 'short'
  | 'tall'

export type RevenueRenewalsToggleColumnId =
  | 'arr'
  | 'health'
  | 'renewal'
  | 'risk'
  | 'stage'

export type RevenueRenewalsColumnId =
  | RevenueRenewalsToggleColumnId
  | 'account'
  | 'actions'

export type RevenueRenewalsFilterField =
  | 'account'
  | 'arr'
  | 'health'
  | 'owner'
  | 'renewal'
  | 'risk'
  | 'segment'
  | 'stage'

export type RevenueRenewalsSortKey = Exclude<RevenueRenewalsColumnId, 'actions'>

export type RevenueRenewalsPerson = TablePerson

export type RevenueRenewalsCondition = DataGridCondition

export type RevenueRenewalsConditionOperator = DataGridConditionOperator

export type RevenueRenewalsView = TableView

export interface RevenueRenewalsAccount {
  logoUrl?: string
  name: string
  segment: RevenueRenewalsSegment
}

export interface RevenueRenewal {
  account: RevenueRenewalsAccount
  arr: number
  dueInDays: number
  health: number
  id: string
  owner: RevenueRenewalsPerson
  renewalDate: string
  risk: RevenueRenewalsRisk
  stage: RevenueRenewalsStage
  upside: number
}

export interface RevenueRenewalsRowAction {
  destructive?: boolean
  id: string
  label: string
}

export type RevenueRenewalsSort = TableSort<RevenueRenewalsSortKey>

export type RevenueRenewalsColumnVisibility =
  TableColumnVisibility<RevenueRenewalsToggleColumnId>

export interface RevenueRenewalsLabels
  extends TableLoadLabels,
    TableViewLabels {
  assignOwner: string
  clearSelection: string
  columns: Record<RevenueRenewalsColumnId, string>
  columnsMenu: string
  conditions: DataGridConditionFilterLabels
  create: string
  density: string
  densities: Record<RevenueRenewalsDensity, string>
  clearSort: string
  sortOption: (column: string, direction: 'asc' | 'desc') => string
  filterCount: (label: string, count: number) => string
  due: (urgency: RevenueRenewalsUrgency, days: number) => string
  empty: string
  fields: Record<RevenueRenewalsFilterField, string>
  health: Record<RevenueRenewalsHealth, string>
  healthScore: (percent: string, level: string) => string
  moveStage: string
  newStage: string
  operators: Record<RevenueRenewalsConditionOperator, string>
  owner: string
  risks: Record<RevenueRenewalsRisk, string>
  rowActionsFor: (account: string) => string
  saveView: string
  segments: Record<RevenueRenewalsSegment, string>
  selectAll: string
  selectAccount: (account: string) => string
  selectedCount: (count: number) => string
  selectionActions: string
  settings: string
  sortBy: string
  stages: Record<RevenueRenewalsStage, string>
  summary: (dueSoon: number, atRisk: number, arrAtRisk: string) => string
  title: string
  toolbar: string
  upside: (amount: string) => string
}

export type RevenueRenewalsLabelsOverride = Partial<
  Omit<
    RevenueRenewalsLabels,
    | 'columns'
    | 'conditions'
    | 'densities'
    | 'fields'
    | 'health'
    | 'operators'
    | 'risks'
    | 'segments'
    | 'stages'
  >
> & {
  columns?: Partial<RevenueRenewalsLabels['columns']>
  conditions?: Partial<RevenueRenewalsLabels['conditions']>
  densities?: Partial<RevenueRenewalsLabels['densities']>
  fields?: Partial<RevenueRenewalsLabels['fields']>
  health?: Partial<RevenueRenewalsLabels['health']>
  operators?: Partial<RevenueRenewalsLabels['operators']>
  risks?: Partial<RevenueRenewalsLabels['risks']>
  segments?: Partial<RevenueRenewalsLabels['segments']>
  stages?: Partial<RevenueRenewalsLabels['stages']>
}

export interface RevenueRenewalsProps
  extends TableFormatProps,
    TableLoadProps,
    TableViewProps {
  /** Merged into the root classes. */
  className?: string
  /**
   * Controls the visible columns; a column is hidden only when its value is
   * `false`.
   */
  columnVisibility?: RevenueRenewalsColumnVisibility
  /**
   * The filter conditions; an incomplete one (no value) does not filter.
   * Conditions join with AND.
   */
  conditions?: readonly RevenueRenewalsCondition[]
  /** Row height. */
  density?: RevenueRenewalsDensity
  /**
   * Overrides the texts; the records merge key by key. Keep the object stable,
   * because the columns are rebuilt when it changes.
   */
  labels?: RevenueRenewalsLabelsOverride
  /**
   * Called by an owner of Atribuir responsável; the item renders only with it
   * and at least one owner.
   */
  onAssignOwner?: (renewalIds: string[], ownerId: string) => void
  /** Called once per change. */
  onColumnVisibilityChange?: (
    visibility: RevenueRenewalsColumnVisibility,
  ) => void
  /**
   * Called by every chip change, the Filtros menu, the chip menu, Limpar
   * filtros and the Limpar filtros item of Configurações; the chips render only
   * with it. The page goes back to the first.
   */
  onConditionsChange?: (conditions: RevenueRenewalsCondition[]) => void
  /** Renders the Nova transação button. */
  onCreate?: () => void
  /**
   * With it, `density` is controlled and Configurações > Altura das linhas
   * reports here.
   */
  onDensityChange?: (density: RevenueRenewalsDensity) => void
  /** Called when `rowActions` changes. */
  onRowAction?: (actionId: string, renewalId: string) => void
  /** Renders Salvar view at the end of Configurações. */
  onSaveView?: () => void
  /** Called on every selection change, Limpar seleção included. */
  onSelectedIdsChange?: (renewalIds: string[]) => void
  /**
   * Called once per sort change, from Configurações > Ordenação; the table has
   * no column menu.
   */
  onSortChange?: (sort: RevenueRenewalsSort | null) => void
  /** Called by a stage of Mover etapa; the item renders only with it. */
  onStageUpdate?: (renewalIds: string[], stage: RevenueRenewalsStage) => void
  /**
   * The items of the Atribuir responsável submenu of the `ActionBar` and the
   * options of the Responsável condition.
   */
  owners?: RevenueRenewalsPerson[]
  /** Rows per page of the footer. */
  pageSize?: number
  /** The rows. Keep the array stable between renders. */
  renewals: RevenueRenewal[]
  /** The row menu column renders only with both. */
  rowActions?: RevenueRenewalsRowAction[]
  /** Controls the selected renewal ids. */
  selectedIds?: string[]
  /**
   * Controls the sort; risk and stage sort by their order, not alphabetically.
   */
  sort?: RevenueRenewalsSort | null
}

export type RevenueRegionsHealth = 'atRisk' | 'healthy' | 'watch'

export type RevenueRegionsDensity =
  | 'compact'
  | 'extra-tall'
  | 'medium'
  | 'short'
  | 'tall'

export type RevenueRegionsToggleColumnId =
  | 'arr'
  | 'health'
  | 'nrr'
  | 'owner'
  | 'renewal'

export type RevenueRegionsColumnId =
  | RevenueRegionsToggleColumnId
  | 'account'
  | 'actions'

export type RevenueRegionsPerson = TablePerson

export interface RevenueRegion {
  description: string
  id: string
  label: string
}

export interface RevenueRegionsAccount {
  arr: number
  health: RevenueRegionsHealth
  id: string
  name: string
  nrr: number
  owner: RevenueRegionsPerson
  regionId: string
  renewal: string
}

export interface RevenueRegionsRowAction {
  destructive?: boolean
  id: string
  label: string
}

export interface RevenueRegionsLabels extends TableLoadLabels {
  allOptions: string
  clearFilters: string
  collapseAll: string
  columns: Record<RevenueRegionsColumnId, string>
  columnsMenu: string
  densities: Record<RevenueRegionsDensity, string>
  density: string
  description: string
  display: string
  empty: string
  expandAll: string
  export: string
  filters: string
  filtersTrigger: (label: string, activeFilters: number) => string
  groupToggle: (region: string, collapsed: boolean) => string
  health: Record<RevenueRegionsHealth, string>
  nextRenewal: (date: string) => string
  nrrTrend: (direction: 'down' | 'up') => string
  rowActionsFor: (account: string) => string
  search: string
  title: string
  toolbar: string
}

export type RevenueRegionsLabelsOverride = Partial<
  Omit<RevenueRegionsLabels, 'columns' | 'densities' | 'health'>
> & {
  densities?: Partial<RevenueRegionsLabels['densities']>
  columns?: Partial<RevenueRegionsLabels['columns']>
  health?: Partial<RevenueRegionsLabels['health']>
}

export interface RevenueRegionsProps extends TableFormatProps, TableLoadProps {
  /** The rows. Keep the array stable between renders. */
  accounts: RevenueRegionsAccount[]
  /** Merged into the root classes. */
  className?: string
  /**
   * The collapsed regions, by region id; without it the table keeps the
   * collapse locally.
   */
  collapsedRegionIds?: readonly string[]
  /** The row height. */
  density?: RevenueRegionsDensity
  /**
   * Overrides the texts; `columns` and `health` merge key by key. Keep the
   * object stable, because the columns are rebuilt when it changes.
   */
  labels?: RevenueRegionsLabelsOverride
  /**
   * Called by a region chevron and by Expandir tudo or Recolher tudo, which
   * passes every region with accounts or `[]`. The button renders only with
   * this callback.
   */
  onCollapsedRegionIdsChange?: (regionIds: readonly string[]) => void
  /** Called by Altura das linhas of the Exibição menu. */
  onDensityChange?: (density: RevenueRegionsDensity) => void
  /** The Exportar button of the toolbar renders only with this callback. */
  onExport?: () => void
  /** The menu column renders only with this callback and `rowActions`. */
  onRowAction?: (actionId: string, accountId: string) => void
  /**
   * The groups, in display order: `{ id, label, description }`. An account
   * whose `regionId` has no region gets no group row.
   */
  regions: RevenueRegion[]
  /** The items of the row menu (`{ id, label, destructive? }`). */
  rowActions?: RevenueRegionsRowAction[]
}

export type RevenueProps =
  | ({
      /** The screen to show: `renewals` or `regions`. */
      context: 'renewals'
    } & RevenueRenewalsProps)
  | ({
      /** The screen to show: `renewals` or `regions`. */
      context: 'regions'
    } & RevenueRegionsProps)
