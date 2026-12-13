import type { RenderLink } from '@tc96/primitives/render-anchor'
import type { ReactNode } from 'react'

export interface Navbar6Crumb {
  href?: string
  id: string
  label: string
}

export interface Navbar6Person {
  id: string
  image?: string
  name: string
}

export interface Navbar6FilterOption {
  id: string
  label: string
}

export interface Navbar6SortOption {
  id: string
  label: string
}

/**
 * User-visible and screen-reader strings of Navbar6; pass a partial object to
 * override the pt-BR defaults.
 */
export interface Navbar6Labels {
  breadcrumb: string
  filter: string
  filterTitle: string
  invite: string
  menu: string
  overflow: (count: number) => string
  people: string
  sort: string
  sortTitle: string
}

export interface Navbar6Props {
  /**
   * Trail shown at the start of the bar; the last item is the current page.
   */
  breadcrumb: Navbar6Crumb[]
  /** Extra classes merged onto the root element. */
  className?: string
  /** Options of the filter control, each with an optional count. */
  filterOptions?: Navbar6FilterOption[]
  /**
   * Ids of the filter options that are checked; any checked filter gives the
   * trigger its active look.
   */
  filters?: string[]
  /**
   * Partial override of the default user-visible and screen-reader strings;
   * omitted keys keep the defaults.
   */
  labels?: Partial<Navbar6Labels>
  /** How many avatars show before the rest collapses into a +N counter. */
  maxPeople?: number
  /**
   * Menu items (`MenuItem`, `MenuSeparator`) rendered in the overflow or
   * account menu; the trigger is hidden when omitted.
   */
  menu?: ReactNode
  /**
   * Called with the ids of the checked filters; the filter menu renders only
   * with `filterOptions`.
   */
  onFiltersChange?: (filters: string[]) => void
  /**
   * Called when the invite button is pressed; the button renders only when
   * provided.
   */
  onInvite?: () => void
  /**
   * Called with the id of the sort option the user picks; the sort menu
   * renders only with `sortOptions`.
   */
  onSortChange?: (sort: string) => void
  /** People shown as an avatar stack. */
  people?: Navbar6Person[]
  /**
   * Builds the link element used for every `href`; defaults to a plain anchor,
   * pass a router link to navigate without a reload.
   */
  renderLink?: RenderLink
  /** Id of the selected sort option. */
  sort?: string
  /** Options of the sort menu. */
  sortOptions?: Navbar6SortOption[]
}
