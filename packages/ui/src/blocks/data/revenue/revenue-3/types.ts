import type {
  GridFormatProps,
  GridLoadLabels,
  GridLoadProps,
  GridPerson,
} from '../../shared/grid/types'

export type Revenue3Health = 'atRisk' | 'healthy' | 'watch'

export type Revenue3Density =
  | 'compact'
  | 'extra-tall'
  | 'medium'
  | 'short'
  | 'tall'

export type Revenue3ToggleColumnId =
  | 'arr'
  | 'health'
  | 'nrr'
  | 'owner'
  | 'renewal'

export type Revenue3ColumnId = Revenue3ToggleColumnId | 'account' | 'actions'

export type Revenue3Person = GridPerson

export interface Revenue3Region {
  description: string
  id: string
  label: string
}

export interface Revenue3Account {
  arr: number
  health: Revenue3Health
  id: string
  name: string
  nrr: number
  owner: Revenue3Person
  regionId: string
  renewal: string
}

export interface Revenue3Summary {
  atRiskArr: number
  portfolioNrr: number
  totalArr: number
}

export interface Revenue3RowAction {
  destructive?: boolean
  id: string
  label: string
}

export interface Revenue3Labels extends GridLoadLabels {
  allOptions: string
  atRiskArr: string
  clearFilters: string
  collapseAll: string
  columns: Record<Revenue3ColumnId, string>
  columnsMenu: string
  densities: Record<Revenue3Density, string>
  density: string
  description: string
  display: string
  empty: string
  expandAll: string
  export: string
  filters: string
  filtersTrigger: (label: string, activeFilters: number) => string
  groupToggle: (region: string, collapsed: boolean) => string
  health: Record<Revenue3Health, string>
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

export type Revenue3LabelsOverride = Partial<
  Omit<Revenue3Labels, 'columns' | 'densities' | 'health'>
> & {
  densities?: Partial<Revenue3Labels['densities']>
  columns?: Partial<Revenue3Labels['columns']>
  health?: Partial<Revenue3Labels['health']>
}

export interface Revenue3Props extends GridFormatProps, GridLoadProps {
  /** The rows. Keep the array stable between renders. */
  accounts: Revenue3Account[]
  /** Merged into the root classes. */
  className?: string
  /**
   * The collapsed regions, by region id; without it the grid keeps the collapse
   * locally.
   */
  collapsedRegionIds?: readonly string[]
  /** The row height. */
  density?: Revenue3Density
  /**
   * Overrides the texts; `columns` and `health` merge key by key. Keep the
   * object stable, because the columns are rebuilt when it changes.
   */
  labels?: Revenue3LabelsOverride
  /**
   * Called by a region chevron and by Expandir tudo or Recolher tudo, which
   * passes every region with accounts or `[]`. The button renders only with
   * this callback.
   */
  onCollapsedRegionIdsChange?: (regionIds: readonly string[]) => void
  /** Called by Altura das linhas of the Exibição menu. */
  onDensityChange?: (density: Revenue3Density) => void
  /** The Exportar button of the toolbar renders only with this callback. */
  onExport?: () => void
  /** The menu column renders only with this callback and `rowActions`. */
  onRowAction?: (actionId: string, accountId: string) => void
  /**
   * The groups, in display order: `{ id, label, description }`. An account
   * whose `regionId` has no region gets no group row.
   */
  regions: Revenue3Region[]
  /** The items of the row menu (`{ id, label, destructive? }`). */
  rowActions?: Revenue3RowAction[]
  /**
   * `{ totalArr, portfolioNrr, atRiskArr }`, the three indicators below the
   * toolbar; without it they are not rendered.
   */
  summary?: Revenue3Summary
}
