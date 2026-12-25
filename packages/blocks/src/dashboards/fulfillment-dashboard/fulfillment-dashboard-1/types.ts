import type { TrendIndicatorLabels } from '@tc96/patterns/widgets/shared/trend-indicator'
import type {
  DashboardBadgeData,
  DashboardFilterOption,
  DashboardFormatProps,
  DashboardHeaderLabels,
  DashboardHeaderProps,
  DashboardKpi,
  DashboardPagination,
  DashboardRowAction,
  DashboardTableLabels,
} from '../../shared/types'

export type FulfillmentDashboard1Kpi = DashboardKpi

export interface FulfillmentDashboard1CapacityPoint {
  capacity: number
  id: string
  label: string
  used: number
}

export interface FulfillmentDashboard1ReasonSlice {
  id: string
  label: string
  value: number
}

export interface FulfillmentDashboard1Exception {
  delayHours: number
  hub: string
  id: string
  order: string
  reason: string
  status: DashboardBadgeData
}

export type FulfillmentDashboard1FilterOption = DashboardFilterOption

export type FulfillmentDashboard1RowAction = DashboardRowAction

export type FulfillmentDashboard1Pagination = DashboardPagination

export interface FulfillmentDashboard1CapacitySummaryItem {
  capacity: string
  label: string
  used: string
}

export interface FulfillmentDashboard1ReasonSummaryItem {
  label: string
  value: string
}

/**
 * User-visible and screen-reader strings of FulfillmentDashboard1; pass a partial object
 * to override the English defaults.
 */
export interface FulfillmentDashboard1Labels
  extends DashboardHeaderLabels, DashboardTableLabels {
  capacityLabel: string
  capacitySummary: (items: FulfillmentDashboard1CapacitySummaryItem[]) => string
  capacityTitle: string
  capacityTotal: string
  capacityUsed: string
  columnActions: string
  columnDelay: string
  columnHub: string
  columnOrder: string
  columnReason: string
  columnStatus: string
  delay: (hours: string) => string
  emptyDescription: string
  emptyTitle: string
  errorDescription: string
  errorTitle: string
  exceptionsTitle: string
  filter: string
  indicators: string
  loading: string
  noExceptions: string
  reasonsLabel: string
  reasonsSummary: (items: FulfillmentDashboard1ReasonSummaryItem[]) => string
  reasonsTitle: string
  retry: string
  rowActionsFor: (order: string) => string
  /** Words screen readers hear before the change of an indicator. */
  trend: TrendIndicatorLabels
}

export interface FulfillmentDashboard1Props
  extends DashboardFormatProps, DashboardHeaderProps {
  /** Capacity and usage per hub, drawn as paired bars. */
  capacity: FulfillmentDashboard1CapacityPoint[]
  /** Extra classes merged onto the root element. */
  className?: string
  /** Replaces the content with the error state and its retry action. */
  error?: boolean
  /** Rows of the exceptions table. */
  exceptions: FulfillmentDashboard1Exception[]
  /** Value of the selected exceptions filter. */
  filter: string
  /** Options of the filter control, each with an optional count. */
  filterOptions: FulfillmentDashboard1FilterOption[]
  /** Indicators rendered as cards at the top of the dashboard. */
  kpis: FulfillmentDashboard1Kpi[]
  /**
   * Partial override of the default user-visible and screen-reader strings;
   * omitted keys keep the defaults.
   */
  labels?: Partial<FulfillmentDashboard1Labels>
  /** Called with the value of the filter option the user picks. */
  onFilterChange: (filter: string) => void
  /** Called with the page number the user navigates to. */
  onPageChange?: (page: number) => void
  /** Called when the retry button of the error state is pressed. */
  onRetry?: () => void
  /**
   * Called with the chosen action id and the id of the row it was chosen on.
   */
  onRowAction?: (actionId: string, exceptionId: string) => void
  /**
   * Called with the new search text; the search input renders only when
   * provided.
   */
  onSearchChange?: (search: string) => void
  /**
   * Current page and page count; the pager renders only together with
   * `onPageChange`.
   */
  pagination?: FulfillmentDashboard1Pagination
  /** Disables the primary actions while a request runs. */
  pending?: boolean
  /** Share of each exception reason, drawn as a donut chart. */
  reasons?: FulfillmentDashboard1ReasonSlice[]
  /**
   * Actions offered in each row menu; the menu renders only together with
   * `onRowAction`.
   */
  rowActions?: FulfillmentDashboard1RowAction[]
  /** Current value of the exceptions search input. */
  search?: string
}
