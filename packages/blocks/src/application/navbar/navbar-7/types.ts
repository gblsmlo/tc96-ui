import type { Locale } from '@daypicker/react'
import type { RenderLink } from '@tc96/primitives/render-anchor'
import type { ReactNode } from 'react'

export interface Navbar7Crumb {
  href?: string
  id: string
  label: string
}

export interface Navbar7Range {
  from?: Date
  to?: Date
}

export interface Navbar7RefreshOption {
  id: string
  label: string
}

export interface Navbar7SearchItem {
  group?: string
  id: string
  label: string
}

/**
 * User-visible and screen-reader strings of Navbar7; pass a partial object to
 * override the pt-BR defaults.
 */
export interface Navbar7Labels {
  breadcrumb: string
  compare: string
  dateRange: string
  dateRangePlaceholder: string
  menu: string
  refresh: string
  refreshInterval: string
  search: string
  searchClose: string
  searchEmpty: string
  searchNavigate: string
  searchOpen: string
  searchPlaceholder: string
  share: string
}

export interface Navbar7Props {
  /**
   * Trail shown at the start of the bar; the last item is the current page.
   */
  breadcrumb: Navbar7Crumb[]
  /**
   * `react-day-picker` locale object used by the calendar of the date range.
   */
  calendarLocale?: Locale
  /** Extra classes merged onto the root element. */
  className?: string
  /** Checked state of the compare toggle. */
  compare?: boolean
  /**
   * Partial override of the default user-visible and screen-reader strings;
   * omitted keys keep the defaults.
   */
  labels?: Partial<Navbar7Labels>
  /** BCP 47 locale used to format the selected date range. */
  locale?: string
  /**
   * Menu items rendered in the overflow menu; the trigger is hidden when
   * omitted.
   */
  menu?: ReactNode
  /**
   * Called with the new toggle state; the toggle renders only when provided.
   */
  onCompareChange?: (compare: boolean) => void
  /**
   * Called with the selected date range; the picker renders only when
   * provided.
   */
  onRangeChange?: (range: Navbar7Range) => void
  /**
   * Called when the refresh button is pressed; the button renders only when
   * provided.
   */
  onRefresh?: () => void
  /**
   * Called with the id of the refresh interval the user picks; the select
   * renders only with `refreshOptions`.
   */
  onRefreshIntervalChange?: (id: string) => void
  /**
   * Called with the id of the search item the user picks; the search renders
   * only with `searchItems`.
   */
  onSearchSelect?: (id: string) => void
  /**
   * Called when the share button is pressed; the button renders only when
   * provided.
   */
  onShare?: () => void
  /** Selected date range; an empty range shows the placeholder. */
  range?: Navbar7Range
  /** Id of the selected refresh interval. */
  refreshInterval?: string
  /** Options of the refresh interval select. */
  refreshOptions?: Navbar7RefreshOption[]
  /**
   * Builds the link element used for every `href`; defaults to a plain anchor,
   * pass a router link to navigate without a reload.
   */
  renderLink?: RenderLink
  /** Items searched by the command dialog, grouped by `group`. */
  searchItems?: Navbar7SearchItem[]
}
