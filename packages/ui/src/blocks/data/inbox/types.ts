import type { Icon } from '@phosphor-icons/react'
import type { CollectionPaginationButtonLabels } from '@tc96/ui/patterns/collection-pagination/components/collection-pagination'
import type {
  DataCollectionLoadLabels,
  DataCollectionLoadProps,
} from '../shared/collection/types'
import type { InboxViewSettingsSchema } from './inbox-schema-ui'

export type InboxCategory = 'court' | 'deadlines' | 'monitoring' | 'tasks'

export type InboxKind =
  | 'deadline-at-risk'
  | 'deadline-fatal'
  | 'deadline-internal'
  | 'deadline-stalled'
  | 'failure-opened'
  | 'movement'
  | 'publication'
  | 'task-assigned'
  | 'task-due'

export type InboxOrigin =
  | 'deadline'
  | 'monitoring'
  | 'movement'
  | 'publication'
  | 'task'

export type InboxSort = 'newest' | 'oldest' | 'unread'

export type InboxReadFilter = 'read' | 'unread'

export type InboxReceivedFilter = 'last30' | 'last7' | 'today'

export type InboxDueTone = 'attention' | 'error' | 'neutral'

export interface InboxDue {
  label: string
  tone: InboxDueTone
}

export interface InboxEntry {
  due: InboxDue | null
  id: string
  kind: InboxKind
  openable?: boolean
  origin: InboxOrigin
  read: boolean
  reason: string
  received: string
  receivedHint?: string
  title: string
}

export type InboxColumnId =
  | 'area'
  | 'due'
  | 'entry'
  | 'origin'
  | 'read'
  | 'reason'
  | 'received'

export type InboxActionId = 'markRead' | 'open'

export interface InboxLabels extends DataCollectionLoadLabels {
  actions: Record<InboxActionId, string>
  allCategories: string
  allKinds: string
  allReadStates: string
  anyDate: string
  categories: Record<InboxCategory, string>
  categoryList: string
  clearFilters: string
  clearSelection: string
  columns: Record<InboxColumnId, string>
  display: string
  empty: string
  emptyFiltered: string
  filterCount: (label: string, count: number) => string
  filters: string
  kind: string
  kinds: Record<InboxKind, string>
  markError: string
  markRead: (title: string) => string
  markUnread: (title: string) => string
  noDue: string
  noDueMark: string
  openEntry: (title: string) => string
  organizeBy: string
  pageRange: (first: number, last: number, total: number) => string
  pagination: string
  paginationButtons: CollectionPaginationButtonLabels
  origins: Record<InboxOrigin, string>
  readFilter: string
  readFilters: Record<InboxReadFilter, string>
  readStates: Record<InboxReadFilter, string>
  receivedFilter: string
  receivedFilters: Record<InboxReceivedFilter, string>
  selectAll: string
  selectedCount: (count: number) => string
  selectEntry: (title: string) => string
  selectionActions: string
  sortBy: string
  sorts: Record<InboxSort, string>
  title: string
  toolbar: string
  viewCountName: (label: string, count: number) => string
}

type InboxNestedLabels =
  | 'actions'
  | 'categories'
  | 'columns'
  | 'kinds'
  | 'origins'
  | 'paginationButtons'
  | 'readFilters'
  | 'readStates'
  | 'receivedFilters'
  | 'sorts'

export type InboxLabelsOverride = Partial<
  Omit<InboxLabels, InboxNestedLabels>
> & {
  [Key in InboxNestedLabels]?: Partial<InboxLabels[Key]>
}

export interface InboxProps extends DataCollectionLoadProps {
  /** Category catalog for the category filter and cells. */
  categories?: readonly InboxCategory[]
  /** The selected category; `null` means every category. */
  category?: InboxCategory | null
  /** Extra classes merged into the root element. */
  className?: string
  /** Width of each column, in pixels. A sized column keeps that width and stops sharing the spare width. */
  columnSizes?: Partial<Record<InboxColumnId, number>>
  /** Replaces the default icon of a category, in the view switcher and in the Área column. */
  icons?: Partial<Record<InboxCategory | 'all', Icon>>
  /** Classes of each due tone, merged over the defaults. */
  dueToneClasses?: Partial<Record<InboxDueTone, string | undefined>>
  /** Record count of each view, shown next to the view name. */
  counts?: Partial<Record<'all' | InboxCategory, number>>
  /** Entries of the current page or window, already filtered and in display order. */
  entries: InboxEntry[]
  /** Whether a filter or search is active; picks the no-result text instead of the empty one. */
  filtered?: boolean
  /** The active kind filter. */
  kindFilter?: InboxKind | null
  /** Texts the component shows; any key left out keeps its pt-BR default. */
  labels?: InboxLabelsOverride
  /** The last mark-as-read failed; shows the error notice. */
  markError?: boolean
  /** Called with the new category when it changes. */
  onCategoryChange?: (category: InboxCategory | null) => void
  /** Called with the new kind filter when the user changes it. */
  onKindFilterChange?: (kind: InboxKind | null) => void
  /** Called with the ids of the entries the user marks as read. */
  onMarkRead?: (entryIds: string[]) => void
  /** Called with the record the user opens; rows and titles open only when set. */
  onOpen?: (entryId: string) => void
  /** Called with the new page when the user changes it. */
  onPageChange?: (page: number) => void
  /** Called with the entry id and the new read state when the user toggles it. */
  onReadChange?: (entryId: string, read: boolean) => void
  /** Called with the new read filter when the user changes it. */
  onReadFilterChange?: (filter: InboxReadFilter | null) => void
  /** Called with the new received filter when the user changes it. */
  onReceivedFilterChange?: (filter: InboxReceivedFilter | null) => void
  /** Called with the new selection when the user selects records; the select column shows only when set. */
  onSelectedIdsChange?: (entryIds: string[]) => void
  /** Called with the new sort when the user changes it. */
  onSortChange?: (sort: InboxSort) => void
  /** Current page, starting at 1. */
  page?: number
  /** Number of pages. */
  pageCount?: number
  /** Records per page. */
  pageSize?: number
  /** The active read state filter; `null` means no filter. */
  readFilter?: InboxReadFilter | null
  /** The active received time filter; `null` means no filter. */
  receivedFilter?: InboxReceivedFilter | null
  /** Ids of the selected records; the block keeps them locally when absent. */
  selectedIds?: string[]
  /** The active sort; `null` means the default order. The block keeps it locally when absent. */
  sort?: InboxSort
  /** Total number of records across every page. */
  total?: number
  /**
   * The Exibição menu as data: the sort and the read, kind and received
   * filters; the block maps them to `sort`, `readFilter`, `kindFilter` and
   * `receivedFilter` and supplies their options. With a custom schema,
   * `labels` no longer shape the menu texts. Build it with
   * `defineInboxViewSettings`, or spread `inboxViewSettingsSchema` to change
   * only some of it.
   */
  viewSettingsSchema?: InboxViewSettingsSchema
}
