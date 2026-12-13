import type { RenderLink } from '@tc96/primitives/render-anchor'
import type {
  DashboardBadgeData,
  DashboardBreadcrumbItem,
  DashboardFilterOption,
  DashboardFormatProps,
  DashboardPagination,
  DashboardRowAction,
  DashboardTableLabels,
  DashboardValueFormat,
} from '../shared/types'

export interface Dashboard4Metric {
  caption?: string
  format?: DashboardValueFormat
  id: string
  label: string
  points: number[]
  value: number
}

export interface Dashboard4Person {
  id: string
  imageUrl?: string
  label: string
}

export interface Dashboard4Module {
  domain: string
  favorite?: boolean
  id: string
  kind: string
  name: string
  owner: Dashboard4Person
  status: DashboardBadgeData
  tasksDone: number
  tasksTotal: number
  window: string
  windowDays: number
}

export type Dashboard4RowAction = DashboardRowAction

export type Dashboard4FilterOption = DashboardFilterOption

export interface Dashboard4Pagination extends DashboardPagination {
  from: number
  to: number
  total: number
}

export type Dashboard4SortKey = 'name' | 'progress' | 'status' | 'window'

export type Dashboard4SortDirection = 'asc' | 'desc'

export interface Dashboard4Sort {
  direction: Dashboard4SortDirection
  key: Dashboard4SortKey
}

/**
 * User-visible and screen-reader strings of Dashboard4; pass a partial object
 * to override the pt-BR defaults.
 */
export interface Dashboard4Labels extends DashboardTableLabels {
  addModule: string
  breadcrumb: string
  columnActions: string
  columnModule: string
  columnProgress: string
  columnStatus: string
  columnWindow: string
  emptyDescription: string
  emptyTitle: string
  errorDescription: string
  errorTitle: string
  favorite: (module: string) => string
  filter: string
  indicators: string
  invite: string
  loading: string
  modulesTitle: string
  noModules: string
  open: (module: string) => string
  rangeOf: (from: number, to: number, total: number) => string
  ready: (percent: string) => string
  retry: string
  rowActionsFor: (module: string) => string
  sortBy: (column: string) => string
  tasks: (done: number, total: number) => string
  team: string
  title: string
  windowDays: (days: number) => string
}

export interface Dashboard4Props extends DashboardFormatProps {
  /** Trail rendered above the title; the last item is the current page. */
  breadcrumbs?: DashboardBreadcrumbItem[]
  /** Extra classes merged onto the root element. */
  className?: string
  /** Replaces the content with the error state and its retry action. */
  error?: boolean
  /** Value of the selected modules filter. */
  filter?: string
  /** Options of the filter control, each with an optional count. */
  filterOptions?: Dashboard4FilterOption[]
  /**
   * Partial override of the default user-visible and screen-reader strings;
   * omitted keys keep the defaults.
   */
  labels?: Partial<Dashboard4Labels>
  /** Metrics rendered as area widgets at the top of the dashboard. */
  metrics: Dashboard4Metric[]
  /** Rows of the modules table. */
  modules: Dashboard4Module[]
  /**
   * Called when the add button is pressed; the button renders only when
   * provided.
   */
  onAddModule?: () => void
  /** Called with the module id and its new favorite state. */
  onFavoriteChange?: (moduleId: string, favorite: boolean) => void
  /** Called with the value of the filter option the user picks. */
  onFilterChange?: (filter: string) => void
  /**
   * Called when the invite button is pressed; the button renders only when
   * provided.
   */
  onInvite?: () => void
  /** Called with the id of the module the user opens. */
  onOpen?: (moduleId: string) => void
  /** Called with the page number the user navigates to. */
  onPageChange?: (page: number) => void
  /** Called when the retry button of the error state is pressed. */
  onRetry?: () => void
  /**
   * Called with the chosen action id and the id of the row it was chosen on.
   */
  onRowAction?: (actionId: string, moduleId: string) => void
  /**
   * Called with the new search text; the search input renders only when
   * provided.
   */
  onSearchChange?: (search: string) => void
  /** Called with the new sort when a sortable column header is pressed. */
  onSortChange: (sort: Dashboard4Sort) => void
  /**
   * Current page and page count; the pager renders only together with
   * `onPageChange`.
   */
  pagination?: Dashboard4Pagination
  /** Disables the primary actions while a request runs. */
  pending?: boolean
  /**
   * Builds the link element used for every `href`; defaults to a plain anchor,
   * pass a router link to navigate without a reload.
   */
  renderLink?: RenderLink
  /**
   * Actions offered in each row menu; the menu renders only together with
   * `onRowAction`.
   */
  rowActions?: Dashboard4RowAction[]
  /** Current value of the search input. */
  search?: string
  /** Current sort key and direction of the modules table. */
  sort: Dashboard4Sort
  /** People listed as the workspace team. */
  team?: Dashboard4Person[]
}
