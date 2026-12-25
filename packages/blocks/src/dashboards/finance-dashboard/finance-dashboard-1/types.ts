import type { RenderLink } from '@tc96/primitives/render-anchor'
import type {
  DashboardBadgeData,
  DashboardFilterOption,
  DashboardFormatProps,
  DashboardOption,
  DashboardPagination,
} from '../../shared/types'

export type FinanceDashboard1MonthColumn = 'current' | 'forecast' | 'realized'

export interface FinanceDashboard1Projection {
  cents: number
  date: string
}

export interface FinanceDashboard1Balances {
  projections: FinanceDashboard1Projection[]
  realizedCents: number
  scope: string
}

export interface FinanceDashboard1RatioIndicator {
  detail: string
  ratio: number | null
}

export interface FinanceDashboard1DaysIndicator {
  days: number | null
  detail: string
}

export interface FinanceDashboard1TextIndicator {
  detail: string
  text: string | null
}

export interface FinanceDashboard1Indicators {
  cashMargin?: FinanceDashboard1RatioIndicator
  collectionDays?: FinanceDashboard1DaysIndicator
  delinquency?: FinanceDashboard1RatioIndicator
  runway?: FinanceDashboard1TextIndicator
}

export interface FinanceDashboard1CashFlowMonth {
  column: FinanceDashboard1MonthColumn
  inflowCents: number
  month: string
  outflowCents: number
}

export interface FinanceDashboard1CashFlowTotals {
  inflowCents: number
  outflowCents: number
  resultCents: number
}

export interface FinanceDashboard1Receivables {
  openCents: number
  overdueCents: number
  receivedCents: number
  totalCents: number
}

export type FinanceDashboard1CategoryKind = 'expense' | 'income'

export interface FinanceDashboard1Category {
  cents: number
  id: string
  name: string
  share: number
}

export interface FinanceDashboard1AccountBalance {
  cents: number
  href?: string
  id: string
  name: string
}

export interface FinanceDashboard1Entry {
  amountCents: number
  description: string
  dueDate: string
  href?: string
  id: string
  kind: string
  status: DashboardBadgeData
}

export interface FinanceDashboard1ClientMoney {
  heldCents: number
  href?: string
  id: string
  name: string
}

export type FinanceDashboard1GridRowKind = 'line' | 'section' | 'total'

export interface FinanceDashboard1GridRow {
  cells: (number | null)[]
  id: string
  kind: FinanceDashboard1GridRowKind
  label: string
  selectable?: boolean
}

export interface FinanceDashboard1GridMonth {
  column: FinanceDashboard1MonthColumn
  month: string
}

export interface FinanceDashboard1CashFlowGrid {
  months: FinanceDashboard1GridMonth[]
  rows: FinanceDashboard1GridRow[]
}

export interface FinanceDashboard1FlowSummaryItem {
  inflow: string
  month: string
  outflow: string
  forecast: boolean
}

export interface FinanceDashboard1AmountSummaryItem {
  label: string
  value: string
}

/**
 * User-visible and screen-reader strings of FinanceDashboard1; pass a partial object
 * to override the English defaults.
 */
export interface FinanceDashboard1Labels {
  account: string
  accountsEmpty: string
  accountsTitle: string
  balancesTitle: string
  cashFlowEmpty: string
  cashFlowLabel: string
  cashFlowSummary: (items: FinanceDashboard1FlowSummaryItem[]) => string
  cashFlowTitle: string
  cashFlowTooltip: (
    month: string,
    series: string,
    value: string,
    forecast: boolean,
  ) => string
  cashMarginHelp: string
  cashMarginLabel: string
  categoriesEmpty: Record<FinanceDashboard1CategoryKind, string>
  categoriesLabel: Record<FinanceDashboard1CategoryKind, string>
  categoriesSummary: (items: FinanceDashboard1AmountSummaryItem[]) => string
  categoriesTitle: string
  categoryKind: string
  categoryKinds: Record<FinanceDashboard1CategoryKind, string>
  categoryTooltip: (name: string, value: string, share: string) => string
  cellEntries: (row: string, month: string, value: string) => string
  clientMoneyEmpty: string
  clientMoneyTitle: string
  collectionDaysHelp: string
  collectionDaysLabel: string
  columnBalance: string
  columnClient: string
  columnLine: string
  days: (count: number, formatted: string) => string
  delinquencyHelp: string
  delinquencyLabel: string
  description: string
  dueSoonEmpty: string
  dueSoonTitle: string
  emptyDescription: string
  emptyTitle: string
  entryMeta: (kind: string, date: string) => string
  errorDescription: string
  errorTitle: string
  export: string
  forecastSeries: string
  gridEmpty: string
  gridScroll: string
  gridTitle: string
  inflowSeries: string
  indicatorsTitle: string
  loading: string
  monthColumns: Record<FinanceDashboard1MonthColumn, string>
  firstPage: string
  lastPage: string
  nextPage: string
  noData: string
  outflowSeries: string
  pagination: string
  period: string
  previousPage: string
  projectedBalance: (date: string) => string
  projectedHelp: string
  realizedBalance: string
  realizedHelp: string
  receivablesLabel: string
  receivablesStates: Record<'open' | 'overdue' | 'received', string>
  receivablesSummary: (items: FinanceDashboard1AmountSummaryItem[]) => string
  receivablesTitle: string
  receivablesTotal: string
  receivablesTooltip: (label: string, value: string) => string
  resultLabel: string
  retry: string
  runwayHelp: string
  runwayLabel: string
  seriesLegend: string
  title: string
}

export interface FinanceDashboard1Props extends DashboardFormatProps {
  /** Id of the selected account. */
  account?: string
  /** Balance of each account. */
  accountBalances?: FinanceDashboard1AccountBalance[]
  /** Options of the account filter. */
  accountOptions?: DashboardFilterOption[]
  /** Realized and projected balances. */
  balances?: FinanceDashboard1Balances
  /** Inflow and outflow per month. */
  cashFlow: FinanceDashboard1CashFlowMonth[]
  /** Months and rows of the cash flow grid. */
  cashFlowGrid?: FinanceDashboard1CashFlowGrid
  /** Totals of the cash flow period. */
  cashFlowTotals?: FinanceDashboard1CashFlowTotals
  /** Kind of category shown in the category chart. */
  categoryKind?: FinanceDashboard1CategoryKind
  /** Extra classes merged onto the root element. */
  className?: string
  /** Money held per client. */
  clientMoney?: FinanceDashboard1ClientMoney[]
  /** Current page and page count of the client money table. */
  clientMoneyPagination?: DashboardPagination
  /** Entries due soon. */
  dueSoon: FinanceDashboard1Entry[]
  /** Replaces the content with the error state and its retry action. */
  error?: boolean
  /** Expenses grouped by category. */
  expenseByCategory: FinanceDashboard1Category[]
  /** Income grouped by category. */
  incomeByCategory: FinanceDashboard1Category[]
  /**
   * Financial indicators of the period: cash margin, runway, collection days
   * and delinquency.
   */
  indicators?: FinanceDashboard1Indicators
  /**
   * Partial override of the default user-visible and screen-reader strings;
   * omitted keys keep the defaults.
   */
  labels?: Partial<FinanceDashboard1Labels>
  /** Called with the account the user picks. */
  onAccountChange?: (account: string) => void
  /** Called with the category kind the user picks. */
  onCategoryKindChange?: (kind: FinanceDashboard1CategoryKind) => void
  /** Called with the row id and month of the grid cell the user selects. */
  onCellSelect?: (rowId: string, month: string) => void
  /** Called with the client money page the user navigates to. */
  onClientMoneyPageChange?: (page: number) => void
  /**
   * Called with the period the user picks; the period select renders only with
   * `period` and `periodOptions`.
   */
  onPeriodChange?: (period: string) => void
  /** Called when the retry button of the error state is pressed. */
  onRetry?: () => void
  /** Disables the primary actions while a request runs. */
  pending?: boolean
  /** Value of the selected period. */
  period?: string
  /** Options of the period select. */
  periodOptions?: DashboardOption[]
  /** Receivables by status. */
  receivables?: FinanceDashboard1Receivables
  /**
   * Builds the link element used for every `href`; defaults to a plain anchor,
   * pass a router link to navigate without a reload.
   */
  renderLink?: RenderLink
  /** IANA time zone used to show due dates. */
  timeZone?: string
}
