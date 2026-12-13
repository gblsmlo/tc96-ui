import type {
  DashboardBadgeData,
  DashboardFormatProps,
  DashboardHeaderLabels,
  DashboardHeaderProps,
  DashboardKpi,
  DashboardPagination,
  DashboardRowAction,
  DashboardTableLabels,
} from '../shared/types'

export type Dashboard2Kpi = DashboardKpi

export interface Dashboard2Channel {
  id: string
  label: string
}

export interface Dashboard2SalesPoint {
  label: string
  plan?: number
  values: Record<string, number>
}

export type Dashboard2RowAction = DashboardRowAction

export type Dashboard2Pagination = DashboardPagination

export interface Dashboard2Order {
  customer: string
  id: string
  number: string
  placedAt: string
  status: DashboardBadgeData
  total: number
}

export type Dashboard2SortKey = 'customer' | 'placedAt' | 'total'

export type Dashboard2SortDirection = 'asc' | 'desc'

export interface Dashboard2Sort {
  direction: Dashboard2SortDirection
  key: Dashboard2SortKey
}

export interface Dashboard2SalesSummaryItem {
  label: string
  total: string
}

export interface Dashboard2MixSummaryItem {
  label: string
  total: string
}

/**
 * User-visible and screen-reader strings of Dashboard2; pass a partial object
 * to override the pt-BR defaults.
 */
export interface Dashboard2Labels
  extends DashboardHeaderLabels,
    DashboardTableLabels {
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
  mixSummary: (items: Dashboard2MixSummaryItem[]) => string
  mixTitle: string
  noOrders: string
  ordersTitle: string
  planSeries: string
  retry: string
  rowActionsFor: (order: string) => string
  salesLabel: string
  salesSummary: (items: Dashboard2SalesSummaryItem[]) => string
  salesTitle: string
  sortBy: (column: string) => string
  title: string
}

export interface Dashboard2Props
  extends DashboardFormatProps,
    DashboardHeaderProps {
  /** Revenue share per sales channel. */
  channels: Dashboard2Channel[]
  /** Extra classes merged onto the root element. */
  className?: string
  /** Replaces the content with the error state and its retry action. */
  error?: boolean
  /** Indicators rendered as cards at the top of the dashboard. */
  kpis: Dashboard2Kpi[]
  /**
   * Partial override of the default user-visible and screen-reader strings;
   * omitted keys keep the defaults.
   */
  labels?: Partial<Dashboard2Labels>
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
  onSortChange: (sort: Dashboard2Sort) => void
  /** Rows of the orders table. */
  orders: Dashboard2Order[]
  /**
   * Current page and page count; the pager renders only together with
   * `onPageChange`.
   */
  pagination?: Dashboard2Pagination
  /** Disables the primary actions while a request runs. */
  pending?: boolean
  /**
   * Actions offered in each row menu; the menu renders only together with
   * `onRowAction`.
   */
  rowActions?: Dashboard2RowAction[]
  /** Sales against plan over the selected period. */
  sales: Dashboard2SalesPoint[]
  /** Current value of the search input. */
  search?: string
  /** Current sort key and direction of the orders table. */
  sort: Dashboard2Sort
}
