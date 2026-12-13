import type { RenderLink } from '@tc96/primitives/render-anchor'
import type {
  DashboardBreadcrumbItem,
  DashboardFormatProps,
  DashboardOption,
} from '../shared/types'

export interface Dashboard6Total {
  count: number
  valueCents: number
}

export interface Dashboard6Stage {
  count: number
  href?: string
  id: string
  name: string
  valueCents: number
}

export interface Dashboard6LossReason {
  count: number
  id: string
  name: string
}

export interface Dashboard6Summary {
  conversion: number | null
  lost: Dashboard6Total
  open: Dashboard6Total
  won: Dashboard6Total
}

export interface Dashboard6CountSummaryItem {
  count: string
  label: string
}

/**
 * User-visible and screen-reader strings of Dashboard6; pass a partial object
 * to override the pt-BR defaults.
 */
export interface Dashboard6Labels {
  breadcrumb: string
  columnLeads: string
  columnStage: string
  columnValue: string
  conversionDetail: string
  conversionLabel: string
  description: string
  emptyDescription: string
  emptyTitle: string
  errorDescription: string
  errorTitle: string
  export: string
  funnelLabel: string
  funnelSummary: (items: Dashboard6CountSummaryItem[]) => string
  funnelTitle: string
  funnelTotal: string
  indicators: string
  leadCount: (count: number, formatted: string) => string
  loading: string
  lossesEmpty: string
  lossesLabel: string
  lossesSummary: (items: Dashboard6CountSummaryItem[]) => string
  lossesTitle: string
  lostLabel: string
  noConversion: string
  openLabel: string
  period: string
  retry: string
  title: string
  tooltip: (label: string, count: string) => string
  wonLabel: string
}

export interface Dashboard6Props extends DashboardFormatProps {
  /** Trail rendered above the title; the last item is the current page. */
  breadcrumbs?: DashboardBreadcrumbItem[]
  /** Extra classes merged onto the root element. */
  className?: string
  /** Replaces the content with the error state and its retry action. */
  error?: boolean
  /**
   * Partial override of the default user-visible and screen-reader strings;
   * omitted keys keep the defaults.
   */
  labels?: Partial<Dashboard6Labels>
  /** Lost deals grouped by reason. */
  lossReasons: Dashboard6LossReason[]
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
  /**
   * Builds the link element used for every `href`; defaults to a plain anchor,
   * pass a router link to navigate without a reload.
   */
  renderLink?: RenderLink
  /** Pipeline stages with their lead count and value. */
  stages: Dashboard6Stage[]
  /**
   * Totals of the period: won, lost and open deals and the conversion rate.
   */
  summary?: Dashboard6Summary
}
