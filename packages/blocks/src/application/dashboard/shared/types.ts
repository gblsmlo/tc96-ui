import type { RenderLink } from '@tc96/primitives/render-anchor'

export type DashboardTone =
  | 'error'
  | 'info'
  | 'outline'
  | 'secondary'
  | 'success'
  | 'warning'

export interface DashboardBadgeData {
  label: string
  tone?: DashboardTone
}

export type DashboardValueFormat = 'currency' | 'number' | 'percent'

export type DashboardTrend = 'negative' | 'neutral' | 'positive'

export interface DashboardKpi {
  delta?: number
  format?: DashboardValueFormat
  id: string
  label: string
  sparkline?: number[]
  trend?: DashboardTrend
  value: number
}

export interface DashboardFormatProps {
  /** ISO 4217 currency code used to format money values. */
  currency?: string
  /** BCP 47 locale used to format numbers, money and dates. */
  locale?: string
}

export interface DashboardBreadcrumbItem {
  href?: string
  label: string
}

export interface DashboardOption {
  label: string
  value: string
}

export interface DashboardFilterOption extends DashboardOption {
  count?: number
}

export interface DashboardRowAction {
  destructive?: boolean
  id: string
  label: string
}

export interface DashboardPagination {
  page: number
  pageCount: number
}

export interface DashboardHeaderProps {
  /** Trail rendered above the title; the last item is the current page. */
  breadcrumbs?: DashboardBreadcrumbItem[]
  /**
   * Called when the export button is pressed; the button renders only when
   * provided.
   */
  onExport?: () => void
  /**
   * Called with the period the user picks; the period select renders only with
   * `period` and `periodOptions`.
   */
  onPeriodChange?: (period: string) => void
  /** Value of the selected period. */
  period?: string
  /** Options of the period select. */
  periodOptions?: DashboardOption[]
  /**
   * Builds the link element used for every `href`; defaults to a plain anchor,
   * pass a router link to navigate without a reload.
   */
  renderLink?: RenderLink
}

/**
 * User-visible and screen-reader strings of DashboardHeader; pass a partial
 * object to override the pt-BR defaults.
 */
export interface DashboardHeaderLabels {
  breadcrumb: string
  description: string
  export: string
  period: string
  title: string
}

/**
 * User-visible and screen-reader strings of DashboardTable; pass a partial
 * object to override the pt-BR defaults.
 */
export interface DashboardTableLabels {
  nextPage: string
  pageOf: (page: number, pageCount: number) => string
  pagination: string
  previousPage: string
  search: string
}
