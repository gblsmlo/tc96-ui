import type { TrendIndicatorLabels } from '@tc96/patterns/widgets/shared/trend-indicator'
import type {
  DashboardBadgeData,
  DashboardFormatProps,
  DashboardHeaderLabels,
  DashboardHeaderProps,
  DashboardKpi,
  DashboardPagination,
  DashboardRowAction,
  DashboardTableLabels,
} from '../../shared/types'

export type RevenueDashboard1Kpi = DashboardKpi

export interface RevenueDashboard1Channel {
  id: string
  label: string
}

export interface RevenueDashboard1SalesPoint {
  label: string
  plan?: number
  values: Record<string, number>
}

export type RevenueDashboard1RowAction = DashboardRowAction

export type RevenueDashboard1Pagination = DashboardPagination

export interface RevenueDashboard1Order {
  customer: string
  id: string
  number: string
  placedAt: string
  status: DashboardBadgeData
  total: number
}

export type RevenueDashboard1SortKey = 'customer' | 'placedAt' | 'total'

export type RevenueDashboard1SortDirection = 'asc' | 'desc'

export interface RevenueDashboard1Sort {
  direction: RevenueDashboard1SortDirection
  key: RevenueDashboard1SortKey
}

export interface RevenueDashboard1SalesSummaryItem {
  label: string
  total: string
}

export interface RevenueDashboard1MixSummaryItem {
  label: string
  total: string
}

/**
 * User-visible and screen-reader strings of RevenueDashboard1; pass a partial object
 * to override the English defaults.
 */
export interface RevenueDashboard1Labels
  extends DashboardHeaderLabels, DashboardTableLabels {
  columnActions: string
  columnCustomer: string
  columnOrder: string
  columnPlacedAt: string
  columnStatus: string
  columnTotal: string
  emptyDescription: string
  emptyTitle: string
  errorDescription: string
  errorTitle: string
  indicators: string
  loading: string
  mixLabel: string
  mixSummary: (items: RevenueDashboard1MixSummaryItem[]) => string
  mixTitle: string
  noOrders: string
  ordersTitle: string
  planSeries: string
  retry: string
  rowActionsFor: (order: string) => string
  salesLabel: string
  salesSummary: (items: RevenueDashboard1SalesSummaryItem[]) => string
  salesTitle: string
  sortBy: (column: string) => string
  title: string
  /** Words screen readers hear before the change of an indicator. */
  trend: TrendIndicatorLabels
}

export interface RevenueDashboard1Props
  extends DashboardFormatProps, DashboardHeaderProps {
  /** Revenue share per sales channel. */
  channels: RevenueDashboard1Channel[]
  /** Extra classes merged onto the root element. */
  className?: string
  /** Replaces the content with the error state and its retry action. */
  error?: boolean
  /** Indicators rendered as cards at the top of the dashboard. */
  kpis: RevenueDashboard1Kpi[]
  /**
   * Partial override of the default user-visible and screen-reader strings;
   * omitted keys keep the defaults.
   */
  labels?: Partial<RevenueDashboard1Labels>
  /** Called with the page number the user navigates to. */
  onPageChange?: (page: number) => void
  /** Called when the retry button of the error state is pressed. */
  onRetry?: () => void
  /**
   * Called with the chosen action id and the id of the row it was chosen on.
   */
  onRowAction?: (actionId: string, orderId: string) => void
  /**
   * Called with the new search text; the search input renders only when
   * provided.
   */
  onSearchChange?: (search: string) => void
  /** Called with the new sort when a sortable column header is pressed. */
  onSortChange: (sort: RevenueDashboard1Sort) => void
  /** Rows of the orders table. */
  orders: RevenueDashboard1Order[]
  /**
   * Current page and page count; the pager renders only together with
   * `onPageChange`.
   */
  pagination?: RevenueDashboard1Pagination
  /** Disables the primary actions while a request runs. */
  pending?: boolean
  /**
   * Actions offered in each row menu; the menu renders only together with
   * `onRowAction`.
   */
  rowActions?: RevenueDashboard1RowAction[]
  /** Sales against plan over the selected period. */
  sales: RevenueDashboard1SalesPoint[]
  /** Current value of the search input. */
  search?: string
  /** Current sort key and direction of the orders table. */
  sort: RevenueDashboard1Sort
}
