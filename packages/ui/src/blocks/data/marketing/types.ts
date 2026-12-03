import type { UseDataTableOptions } from '@tc96/ui/patterns/data-table/use-data-table'
import type {
  TableColumnVisibility,
  TableFormatProps,
  TableLoadLabels,
  TableLoadProps,
  TableSettingsLabels,
  TableSort,
} from '../shared/table/types'

export type MarketingChannel =
  | 'display'
  | 'email'
  | 'search'
  | 'social'
  | 'video'

export type MarketingStatus = 'active' | 'ended' | 'learning' | 'paused'

export type MarketingToggleColumnId =
  | 'conversions'
  | 'cpa'
  | 'newBuyers'
  | 'roas'
  | 'spend'
  | 'status'
  | 'trend'

export type MarketingColumnId = MarketingToggleColumnId | 'actions' | 'campaign'

export type MarketingSortKey =
  | 'campaign'
  | 'conversions'
  | 'cpa'
  | 'newBuyers'
  | 'roas'
  | 'spend'
  | 'status'

export type MarketingDeltaDirection = 'down' | 'flat' | 'up'

export interface MarketingCampaign {
  budget: number
  channel: MarketingChannel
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
  status: MarketingStatus
  trend: number[]
}

export type MarketingDensity = NonNullable<
  UseDataTableOptions<MarketingCampaign>['density']
>

export interface MarketingPeriod {
  from: string
  to: string
}

export interface MarketingRowAction {
  destructive?: boolean
  id: string
  label: string
}

export type MarketingSort = TableSort<MarketingSortKey>

export type MarketingColumnVisibility =
  TableColumnVisibility<MarketingToggleColumnId>

export interface MarketingLabels extends TableLoadLabels, TableSettingsLabels {
  channels: Record<MarketingChannel, string>
  clearFilters: string
  columns: Record<MarketingColumnId, string>
  columnsMenu: string
  create: string
  delta: (direction: MarketingDeltaDirection, favorable: boolean) => string
  density: string
  display: string
  empty: string
  export: string
  filterAll: string
  filters: string
  newBuyersShare: (percent: string) => string
  ofBudget: (percent: string) => string
  pageSize: string
  period: (from: string, to: string) => string
  roasOfTarget: (value: string, target: string) => string
  rowActionsFor: (campaign: string) => string
  search: string
  settings: string
  sortBy: string
  statuses: Record<MarketingStatus, string>
  subtitle: (total: number, active: number, period: string) => string
  title: string
  toolbar: string
  trendSummary: (from: string, to: string) => string
}

export type MarketingLabelsOverride = Partial<
  Omit<MarketingLabels, 'channels' | 'columns' | 'densities' | 'statuses'>
> & {
  channels?: Partial<MarketingLabels['channels']>
  columns?: Partial<MarketingLabels['columns']>
  densities?: Partial<MarketingLabels['densities']>
  statuses?: Partial<MarketingLabels['statuses']>
}

export interface MarketingProps extends TableFormatProps, TableLoadProps {
  /** The rows. Keep the array stable between renders. */
  campaigns: MarketingCampaign[]
  /** Merged into the root classes. */
  className?: string
  /**
   * Controls the visible columns; a column is hidden only when its value is
   * `false`.
   */
  columnVisibility?: MarketingColumnVisibility
  /** The row height. Controlled only with `onDensityChange`. */
  density?: MarketingDensity
  /**
   * Overrides the texts of the block; `channels`, `columns`, `densities` and
   * `statuses` merge key by key. Keep the object stable, because the columns
   * are rebuilt when it changes.
   */
  labels?: MarketingLabelsOverride
  /** Called once per change, from the Colunas submenu. */
  onColumnVisibilityChange?: (visibility: MarketingColumnVisibility) => void
  /** The Nova campanha button renders only with it. */
  onCreate?: () => void
  /** Called when the Altura das linhas submenu changes the density. */
  onDensityChange?: (density: MarketingDensity) => void
  /** The Exportar button renders only with it. */
  onExport?: () => void
  /** The menu column renders only with `rowActions` and this callback. */
  onRowAction?: (actionId: string, campaignId: string) => void
  /** Called once per sort change, from the Ordenação submenu. */
  onSortChange?: (sort: MarketingSort | null) => void
  /** Initial rows per page of the footer. */
  pageSize?: number
  /**
   * The choices of the Linhas por página selector; `pageSize` joins them when
   * it is not listed.
   */
  pageSizeOptions?: readonly number[]
  /** ISO dates shown in the subtitle. */
  period: MarketingPeriod
  /** The items of the row menu. */
  rowActions?: MarketingRowAction[]
  /** Controls the sort. Without it the table sorts locally. */
  sort?: MarketingSort | null
}
