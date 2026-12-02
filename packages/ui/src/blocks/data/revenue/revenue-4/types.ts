import type {
  TableFormatProps,
  TableLoadLabels,
  TableLoadProps,
  TablePerson,
} from '../../shared/table/types'

export type Revenue4Health = 'atRisk' | 'healthy' | 'watch'

export type Revenue4Density =
  | 'compact'
  | 'extra-tall'
  | 'medium'
  | 'short'
  | 'tall'

export type Revenue4ToggleColumnId =
  | 'arr'
  | 'health'
  | 'nrr'
  | 'owner'
  | 'renewal'

export type Revenue4ColumnId = Revenue4ToggleColumnId | 'account' | 'actions'

export type Revenue4Person = TablePerson

export interface Revenue4Region {
  description: string
  id: string
  label: string
}

export interface Revenue4Account {
  arr: number
  health: Revenue4Health
  id: string
  name: string
  nrr: number
  owner: Revenue4Person
  regionId: string
  renewal: string
}

export interface Revenue4Summary {
  atRiskArr: number
  portfolioNrr: number
  totalArr: number
}

export interface Revenue4RowAction {
  destructive?: boolean
  id: string
  label: string
}

export interface Revenue4Labels extends TableLoadLabels {
  allOptions: string
  atRiskArr: string
  clearFilters: string
  collapseAll: string
  columns: Record<Revenue4ColumnId, string>
  columnsMenu: string
  densities: Record<Revenue4Density, string>
  density: string
  description: string
  display: string
  empty: string
  expandAll: string
  export: string
  filters: string
  filtersTrigger: (label: string, activeFilters: number) => string
  groupToggle: (region: string, collapsed: boolean) => string
  health: Record<Revenue4Health, string>
  kpis: string
  nextRenewal: (date: string) => string
  nrrTrend: (direction: 'down' | 'up') => string
  portfolioNrr: string
  rowActionsFor: (account: string) => string
  search: string
  title: string
  toolbar: string
  totalArr: string
}

export type Revenue4LabelsOverride = Partial<
  Omit<Revenue4Labels, 'columns' | 'densities' | 'health'>
> & {
  densities?: Partial<Revenue4Labels['densities']>
  columns?: Partial<Revenue4Labels['columns']>
  health?: Partial<Revenue4Labels['health']>
}

export interface Revenue4Props extends TableFormatProps, TableLoadProps {
  /** The rows. Keep the array stable between renders. */
  accounts: Revenue4Account[]
  /** Merged into the root classes. */
  className?: string
  /**
   * The collapsed regions, by region id; without it the table keeps the
   * collapse locally.
   */
  collapsedRegionIds?: readonly string[]
  /** The row height. */
  density?: Revenue4Density
  /**
   * Overrides the texts; `columns` and `health` merge key by key. Keep the
   * object stable, because the columns are rebuilt when it changes.
   */
  labels?: Revenue4LabelsOverride
  /**
   * Called by a region chevron and by Expandir tudo or Recolher tudo, which
   * passes every region with accounts or `[]`. The button renders only with
   * this callback.
   */
  onCollapsedRegionIdsChange?: (regionIds: readonly string[]) => void
  /** Called by Altura das linhas of the Exibição menu. */
  onDensityChange?: (density: Revenue4Density) => void
  /** The Exportar button of the toolbar renders only with this callback. */
  onExport?: () => void
  /** The menu column renders only with this callback and `rowActions`. */
  onRowAction?: (actionId: string, accountId: string) => void
  /**
   * The groups, in display order: `{ id, label, description }`. An account
   * whose `regionId` has no region gets no group row.
   */
  regions: Revenue4Region[]
  /** The items of the row menu (`{ id, label, destructive? }`). */
  rowActions?: Revenue4RowAction[]
  /**
   * `{ totalArr, portfolioNrr, atRiskArr }`, the three indicators below the
   * toolbar; without it they are not rendered.
   */
  summary?: Revenue4Summary
}
