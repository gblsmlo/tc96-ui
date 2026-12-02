import type { UseDataGridOptions } from '@tc96/ui/patterns/data-grid/hooks/use-data-grid'
import type {
  GridColumnVisibility,
  GridFormatProps,
  GridLoadLabels,
  GridLoadProps,
  GridSettingsLabels,
  GridSort,
} from '../../shared/grid/types'

export type Marketing1Channel =
  | 'display'
  | 'email'
  | 'search'
  | 'social'
  | 'video'

export type Marketing1Status = 'active' | 'ended' | 'learning' | 'paused'

export type Marketing1ToggleColumnId =
  | 'conversions'
  | 'cpa'
  | 'newBuyers'
  | 'roas'
  | 'spend'
  | 'status'
  | 'trend'

export type Marketing1ColumnId =
  | Marketing1ToggleColumnId
  | 'actions'
  | 'campaign'

export type Marketing1SortKey =
  | 'campaign'
  | 'conversions'
  | 'cpa'
  | 'newBuyers'
  | 'roas'
  | 'spend'
  | 'status'

export type Marketing1DeltaDirection = 'down' | 'flat' | 'up'

export interface Marketing1Campaign {
  budget: number
  channel: Marketing1Channel
  conversions: number
  conversionsDelta: number
  country: string
  cpa: number
  cpaDelta: number
  id: string
  name: string
  newBuyers: number
  objective: string
  roas: number
  roasTarget: number
  spend: number
  status: Marketing1Status
  trend: number[]
}

export type Marketing1Density = NonNullable<
  UseDataGridOptions<Marketing1Campaign>['density']
>

export interface Marketing1Summary {
  averageCpa: number
  averageCpaDelta: number
  averageRoas: number
  belowTarget: number
  budget: number
  conversions: number
  conversionsDelta: number
  ctr: number
  impressions: number
  roasTarget: number
  spend: number
}

export interface Marketing1Period {
  from: string
  to: string
}

export interface Marketing1RowAction {
  destructive?: boolean
  id: string
  label: string
}

export type Marketing1Sort = GridSort<Marketing1SortKey>

export type Marketing1ColumnVisibility =
  GridColumnVisibility<Marketing1ToggleColumnId>

export interface Marketing1Labels extends GridLoadLabels, GridSettingsLabels {
  channels: Record<Marketing1Channel, string>
  clearFilters: string
  columns: Record<Marketing1ColumnId, string>
  columnsMenu: string
  create: string
  ctr: (percent: string) => string
  delta: (direction: Marketing1DeltaDirection, favorable: boolean) => string
  density: string
  display: string
  empty: string
  export: string
  filterAll: string
  filters: string
  kpiBelowTarget: string
  kpiConversions: string
  kpiCpa: string
  kpiImpressions: string
  kpiRoas: string
  kpiSpend: string
  kpis: string
  newBuyersShare: (percent: string) => string
  ofBudget: (percent: string) => string
  ofCampaigns: (total: number) => string
  pageSize: string
  period: (from: string, to: string) => string
  roasOfTarget: (value: string, target: string) => string
  roasTarget: (target: string) => string
  rowActionsFor: (campaign: string) => string
  search: string
  settings: string
  sortBy: string
  statuses: Record<Marketing1Status, string>
  subtitle: (total: number, active: number, period: string) => string
  title: string
  toolbar: string
  trendSummary: (from: string, to: string) => string
}

export type Marketing1LabelsOverride = Partial<
  Omit<Marketing1Labels, 'channels' | 'columns' | 'densities' | 'statuses'>
> & {
  channels?: Partial<Marketing1Labels['channels']>
  columns?: Partial<Marketing1Labels['columns']>
  densities?: Partial<Marketing1Labels['densities']>
  statuses?: Partial<Marketing1Labels['statuses']>
}

export interface Marketing1Props extends GridFormatProps, GridLoadProps {
  /** The rows. Keep the array stable between renders. */
  campaigns: Marketing1Campaign[]
  /** Merged into the root classes. */
  className?: string
  /**
   * Controls the visible columns; a column is hidden only when its value is
   * `false`.
   */
  columnVisibility?: Marketing1ColumnVisibility
  /** The row height. Controlled only with `onDensityChange`. */
  density?: Marketing1Density
  /**
   * Overrides the texts of the block; `channels`, `columns`, `densities` and
   * `statuses` merge key by key. Keep the object stable, because the columns
   * are rebuilt when it changes.
   */
  labels?: Marketing1LabelsOverride
  /** Called once per change, from the Colunas submenu or a column menu. */
  onColumnVisibilityChange?: (visibility: Marketing1ColumnVisibility) => void
  /** The Nova campanha button renders only with it. */
  onCreate?: () => void
  /** Called when the Altura das linhas submenu changes the density. */
  onDensityChange?: (density: Marketing1Density) => void
  /** The Exportar button renders only with it. */
  onExport?: () => void
  /** The menu column renders only with `rowActions` and this callback. */
  onRowAction?: (actionId: string, campaignId: string) => void
  /**
   * Called once per sort change, from the Ordenação submenu or a column menu.
   */
  onSortChange?: (sort: Marketing1Sort | null) => void
  /** Initial rows per page of the footer. */
  pageSize?: number
  /**
   * The choices of the Linhas por página selector; `pageSize` joins them when
   * it is not listed.
   */
  pageSizeOptions?: readonly number[]
  /** ISO dates shown in the subtitle. */
  period: Marketing1Period
  /** The items of the row menu. */
  rowActions?: Marketing1RowAction[]
  /** Controls the sort. Without it the grid sorts locally. */
  sort?: Marketing1Sort | null
  /** The six indicators, already aggregated by the app. */
  summary: Marketing1Summary
}
