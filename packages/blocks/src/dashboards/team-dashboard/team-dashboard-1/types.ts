import type { TrendIndicatorLabels } from '@tc96/patterns/widgets/shared/trend-indicator'
import type {
  DashboardBadgeData,
  DashboardFormatProps,
  DashboardHeaderLabels,
  DashboardHeaderProps,
  DashboardKpi,
  DashboardPagination,
  DashboardTableLabels,
} from '../../shared/types'

export type TeamDashboard1Kpi = DashboardKpi

export type TeamDashboard1Pagination = DashboardPagination

export interface TeamDashboard1Member {
  avatarSrc?: string
  coverage: number
  id: string
  name: string
  role: string
  shift: string
  status: DashboardBadgeData
}

export interface TeamDashboard1QueueItem {
  actionLabel?: string
  description: string
  id: string
  priority?: DashboardBadgeData
  title: string
}

export interface TeamDashboard1ForecastPoint {
  forecast: number
  label: string
  supply: number
}

export interface TeamDashboard1ForecastSummaryItem {
  forecast: string
  label: string
  supply: string
}

/**
 * User-visible and screen-reader strings of TeamDashboard1; pass a partial object
 * to override the English defaults.
 */
export interface TeamDashboard1Labels
  extends DashboardHeaderLabels, DashboardTableLabels {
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
  forecastSummary: (items: TeamDashboard1ForecastSummaryItem[]) => string
  forecastTitle: string
  indicators: string
  loading: string
  noCrew: string
  noQueue: string
  queueTitle: string
  retry: string
  supplySeries: string
  title: string
  /** Words screen readers hear before the change of an indicator. */
  trend: TrendIndicatorLabels
}

export interface TeamDashboard1Props
  extends DashboardFormatProps, DashboardHeaderProps {
  /** Extra classes merged onto the root element. */
  className?: string
  /** Members listed with their coverage. */
  crew: TeamDashboard1Member[]
  /** Replaces the content with the error state and its retry action. */
  error?: boolean
  /** Forecast of supply against demand over time. */
  forecast: TeamDashboard1ForecastPoint[]
  /** Indicators rendered as cards at the top of the dashboard. */
  kpis?: TeamDashboard1Kpi[]
  /**
   * Partial override of the default user-visible and screen-reader strings;
   * omitted keys keep the defaults.
   */
  labels?: Partial<TeamDashboard1Labels>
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
  pagination?: TeamDashboard1Pagination
  /** Disables the primary actions while a request runs. */
  pending?: boolean
  /** Items waiting for a decision. */
  queue: TeamDashboard1QueueItem[]
  /** Current value of the search input. */
  search?: string
}
