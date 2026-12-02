import type { UseDataTableOptions } from '@tc96/ui/patterns/data-table/use-data-table'
import type {
  TableColumnVisibility,
  TableFormatProps,
  TableLoadLabels,
  TableLoadProps,
  TableSettingsLabels,
  TableSort,
} from '../../shared/table/types'

export type Marketing2Channel =
  | 'display'
  | 'email'
  | 'search'
  | 'social'
  | 'video'

export type Marketing2Status = 'active' | 'ended' | 'learning' | 'paused'

export type Marketing2ToggleColumnId =
  | 'conversions'
  | 'cpa'
  | 'newBuyers'
  | 'roas'
  | 'spend'
  | 'status'
  | 'trend'

export type Marketing2ColumnId =
  | Marketing2ToggleColumnId
  | 'actions'
  | 'campaign'

export type Marketing2SortKey =
  | 'campaign'
  | 'conversions'
  | 'cpa'
  | 'newBuyers'
  | 'roas'
  | 'spend'
  | 'status'

export type Marketing2DeltaDirection = 'down' | 'flat' | 'up'

export interface Marketing2Campaign {
  budget: number
  channel: Marketing2Channel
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
  status: Marketing2Status
  trend: number[]
}

export type Marketing2Density = NonNullable<
  UseDataTableOptions<Marketing2Campaign>['density']
>

export interface Marketing2Summary {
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

export interface Marketing2Period {
  from: string
  to: string
}

export interface Marketing2RowAction {
  destructive?: boolean
  id: string
  label: string
}

export type Marketing2Sort = TableSort<Marketing2SortKey>

export type Marketing2ColumnVisibility =
  TableColumnVisibility<Marketing2ToggleColumnId>

export interface Marketing2Labels extends TableLoadLabels, TableSettingsLabels {
  channels: Record<Marketing2Channel, string>
  clearFilters: string
  columns: Record<Marketing2ColumnId, string>
  columnsMenu: string
  create: string
  ctr: (percent: string) => string
  delta: (direction: Marketing2DeltaDirection, favorable: boolean) => string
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
  statuses: Record<Marketing2Status, string>
  subtitle: (total: number, active: number, period: string) => string
  title: string
  toolbar: string
  trendSummary: (from: string, to: string) => string
}

export type Marketing2LabelsOverride = Partial<
  Omit<Marketing2Labels, 'channels' | 'columns' | 'densities' | 'statuses'>
> & {
  channels?: Partial<Marketing2Labels['channels']>
  columns?: Partial<Marketing2Labels['columns']>
  densities?: Partial<Marketing2Labels['densities']>
  statuses?: Partial<Marketing2Labels['statuses']>
}

export interface Marketing2Props extends TableFormatProps, TableLoadProps {
  /** The rows. Keep the array stable between renders. */
  campaigns: Marketing2Campaign[]
  /** Merged into the root classes. */
  className?: string
  /**
   * Controls the visible columns; a column is hidden only when its value is
   * `false`.
   */
  columnVisibility?: Marketing2ColumnVisibility
  /** The row height. Controlled only with `onDensityChange`. */
  density?: Marketing2Density
  /**
   * Overrides the texts of the block; `channels`, `columns`, `densities` and
   * `statuses` merge key by key. Keep the object stable, because the columns
   * are rebuilt when it changes.
   */
  labels?: Marketing2LabelsOverride
  /** Called once per change, from the Colunas submenu. */
  onColumnVisibilityChange?: (visibility: Marketing2ColumnVisibility) => void
  /** The Nova campanha button renders only with it. */
  onCreate?: () => void
  /** Called when the Altura das linhas submenu changes the density. */
  onDensityChange?: (density: Marketing2Density) => void
  /** The Exportar button renders only with it. */
  onExport?: () => void
  /** The menu column renders only with `rowActions` and this callback. */
  onRowAction?: (actionId: string, campaignId: string) => void
  /** Called once per sort change, from the Ordenação submenu. */
  onSortChange?: (sort: Marketing2Sort | null) => void
  /** Initial rows per page of the footer. */
  pageSize?: number
  /**
   * The choices of the Linhas por página selector; `pageSize` joins them when
   * it is not listed.
   */
  pageSizeOptions?: readonly number[]
  /** ISO dates shown in the subtitle. */
  period: Marketing2Period
  /** The items of the row menu. */
  rowActions?: Marketing2RowAction[]
  /** Controls the sort. Without it the table sorts locally. */
  sort?: Marketing2Sort | null
  /** The six indicators, already aggregated by the app. */
  summary: Marketing2Summary
}
