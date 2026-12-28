import type { StatusType } from '@tc96/patterns/status-badge/core'

export interface DashboardBadgeData {
  label: string
  /** Color and icon of the `StatusBadge`; neutral when omitted. */
  tone?: StatusType
}

export type DashboardValueFormat = 'currency' | 'number' | 'percent'

export interface DashboardKpi {
  delta?: number
  format?: DashboardValueFormat
  id: string
  label: string
  /** Colors a rise as bad and a fall as good, for a number that should go down. */
  lowerIsBetter?: boolean
  sparkline?: number[]
  value: number
}

export interface DashboardFormatProps {
  /** ISO 4217 currency code used to format money values. */
  currency?: string
  /** BCP 47 locale used to format numbers, money and dates. */
  locale?: string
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
}

/**
 * User-visible and screen-reader strings of DashboardHeader; pass a partial
 * object to override the English defaults.
 */
export interface DashboardHeaderLabels {
  description: string
  export: string
  period: string
  title: string
}

/**
 * User-visible and screen-reader strings of DashboardTable; pass a partial
 * object to override the English defaults.
 */
export interface DashboardTableLabels {
  firstPage: string
  lastPage: string
  nextPage: string
  pagination: string
  previousPage: string
  search: string
}
