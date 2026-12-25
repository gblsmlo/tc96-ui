import type { RenderLink } from '@tc96/primitives/render-anchor'
import type { DashboardFormatProps, DashboardOption } from '../../shared/types'

export interface CrmDashboard1Total {
  count: number
  valueCents: number
}

export interface CrmDashboard1Stage {
  count: number
  href?: string
  id: string
  name: string
  valueCents: number
}

export interface CrmDashboard1LossReason {
  count: number
  id: string
  name: string
}

export interface CrmDashboard1Summary {
  conversion: number | null
  lost: CrmDashboard1Total
  open: CrmDashboard1Total
  won: CrmDashboard1Total
}

export interface CrmDashboard1CountSummaryItem {
  count: string
  label: string
}

/**
 * User-visible and screen-reader strings of CrmDashboard1; pass a partial object
 * to override the English defaults.
 */
export interface CrmDashboard1Labels {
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
  funnelSummary: (items: CrmDashboard1CountSummaryItem[]) => string
  funnelTitle: string
  funnelTotal: string
  indicators: string
  leadCount: (count: number, formatted: string) => string
  loading: string
  lossesEmpty: string
  lossesLabel: string
  lossesSummary: (items: CrmDashboard1CountSummaryItem[]) => string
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

export interface CrmDashboard1Props extends DashboardFormatProps {
  /** Extra classes merged onto the root element. */
  className?: string
  /** Replaces the content with the error state and its retry action. */
  error?: boolean
  /**
   * Partial override of the default user-visible and screen-reader strings;
   * omitted keys keep the defaults.
   */
  labels?: Partial<CrmDashboard1Labels>
  /** Lost deals grouped by reason. */
  lossReasons: CrmDashboard1LossReason[]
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
  stages: CrmDashboard1Stage[]
  /**
   * Totals of the period: won, lost and open deals and the conversion rate.
   */
  summary?: CrmDashboard1Summary
}
