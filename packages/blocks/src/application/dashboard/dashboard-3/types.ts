import type {
  DashboardBadgeData,
  DashboardFormatProps,
  DashboardHeaderLabels,
  DashboardHeaderProps,
  DashboardKpi,
  DashboardPagination,
  DashboardTableLabels,
} from '../shared/types'

export type Dashboard3Kpi = DashboardKpi

export type Dashboard3Pagination = DashboardPagination

export interface Dashboard3Member {
  avatarSrc?: string
  coverage: number
  id: string
  name: string
  role: string
  shift: string
  status: DashboardBadgeData
}

export interface Dashboard3QueueItem {
  actionLabel?: string
  description: string
  id: string
  priority?: DashboardBadgeData
  title: string
}

export interface Dashboard3ForecastPoint {
  forecast: number
  label: string
  supply: number
}

export interface Dashboard3ForecastSummaryItem {
  forecast: string
  label: string
  supply: string
}

/**
 * User-visible and screen-reader strings of Dashboard3; pass a partial object
 * to override the pt-BR defaults.
 */
export interface Dashboard3Labels
  extends DashboardHeaderLabels,
    DashboardTableLabels {
  action: string
  actionFor: (action: string, title: string) => string
  columnCoverage: string
  columnMember: string
  columnRole: string
  columnShift: string
  columnStatus: string
  coverageOf: (name: string) => string
  crewTitle: string
  emptyDescription: string
  emptyTitle: string
  errorDescription: string
  errorTitle: string
  forecastLabel: string
  forecastSeries: string
  forecastSummary: (items: Dashboard3ForecastSummaryItem[]) => string
  forecastTitle: string
  indicators: string
  loading: string
  noCrew: string
  noQueue: string
  queueTitle: string
  retry: string
  supplySeries: string
  title: string
}

export interface Dashboard3Props
  extends DashboardFormatProps,
    DashboardHeaderProps {
  /** Extra classes merged onto the root element. */
  className?: string
  /** Members listed with their coverage. */
  crew: Dashboard3Member[]
  /** Replaces the content with the error state and its retry action. */
  error?: boolean
  /** Forecast of supply against demand over time. */
  forecast: Dashboard3ForecastPoint[]
  /** Indicators rendered as cards at the top of the dashboard. */
  kpis?: Dashboard3Kpi[]
  /**
   * Partial override of the default user-visible and screen-reader strings;
   * omitted keys keep the defaults.
   */
  labels?: Partial<Dashboard3Labels>
  /** Called with the id of the queue item whose action was pressed. */
  onAction?: (id: string) => void
  /** Called with the page number the user navigates to. */
  onPageChange?: (page: number) => void
  /** Called when the retry button of the error state is pressed. */
  onRetry?: () => void
  /**
   * Called with the new search text; the search input renders only when
   * provided.
   */
  onSearchChange?: (search: string) => void
  /**
   * Current page and page count; the pager renders only together with
   * `onPageChange`.
   */
  pagination?: Dashboard3Pagination
  /** Disables the primary actions while a request runs. */
  pending?: boolean
  /** Items waiting for a decision. */
  queue: Dashboard3QueueItem[]
  /** Current value of the search input. */
  search?: string
}
