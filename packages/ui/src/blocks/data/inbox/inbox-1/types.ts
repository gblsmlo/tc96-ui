import type { CollectionPaginationButtonLabels } from '@tc96/ui/patterns/collection-pagination/components/collection-pagination'
import type {
  DataCollectionLoadLabels,
  DataCollectionLoadProps,
} from '../../shared/collection/types'

export type Inbox1Category = 'court' | 'deadlines' | 'monitoring' | 'tasks'

export type Inbox1Kind =
  | 'deadline-at-risk'
  | 'deadline-fatal'
  | 'deadline-internal'
  | 'deadline-stalled'
  | 'failure-opened'
  | 'movement'
  | 'publication'
  | 'task-assigned'
  | 'task-due'

export type Inbox1Origin =
  | 'deadline'
  | 'monitoring'
  | 'movement'
  | 'publication'
  | 'task'

export type Inbox1Sort = 'newest' | 'oldest' | 'unread'

export type Inbox1ReadFilter = 'read' | 'unread'

export type Inbox1ReceivedFilter = 'last30' | 'last7' | 'today'

export type Inbox1DueTone = 'attention' | 'error' | 'neutral'

export interface Inbox1Due {
  label: string
  tone: Inbox1DueTone
}

export interface Inbox1Entry {
  due: Inbox1Due | null
  id: string
  kind: Inbox1Kind
  openable?: boolean
  origin: Inbox1Origin
  read: boolean
  reason: string
  received: string
  receivedHint?: string
  title: string
}

export type Inbox1ColumnId =
  | 'due'
  | 'entry'
  | 'origin'
  | 'read'
  | 'reason'
  | 'received'

export type Inbox1ActionId = 'markRead' | 'open'

export type Inbox1OriginColors = Partial<Record<Inbox1Origin, string>>

export interface Inbox1Labels extends DataCollectionLoadLabels {
  actions: Record<Inbox1ActionId, string>
  allCategories: string
  allKinds: string
  allReadStates: string
  anyDate: string
  categories: Record<Inbox1Category, string>
  categoryList: string
  clearFilters: string
  clearSelection: string
  columns: Record<Inbox1ColumnId, string>
  display: string
  empty: string
  emptyFiltered: string
  filterCount: (label: string, count: number) => string
  filters: string
  kind: string
  kinds: Record<Inbox1Kind, string>
  markError: string
  markRead: (title: string) => string
  markUnread: (title: string) => string
  noDue: string
  noDueMark: string
  openEntry: (title: string) => string
  pageRange: (first: number, last: number, total: number) => string
  pagination: string
  paginationButtons: CollectionPaginationButtonLabels
  origins: Record<Inbox1Origin, string>
  readFilter: string
  readFilters: Record<Inbox1ReadFilter, string>
  readStates: Record<Inbox1ReadFilter, string>
  receivedFilter: string
  receivedFilters: Record<Inbox1ReceivedFilter, string>
  selectAll: string
  selectedCount: (count: number) => string
  selectEntry: (title: string) => string
  selectionActions: string
  sort: string
  sortBy: string
  sorts: Record<Inbox1Sort, string>
  title: string
  toolbar: string
  viewCountName: (label: string, count: number) => string
}

type Inbox1NestedLabels =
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

export type Inbox1LabelsOverride = Partial<
  Omit<Inbox1Labels, Inbox1NestedLabels>
> & {
  [Key in Inbox1NestedLabels]?: Partial<Inbox1Labels[Key]>
}

export interface Inbox1Props extends DataCollectionLoadProps {
  /** Category catalog for the category filter and cells. */
  categories?: readonly Inbox1Category[]
  /** The selected category; `null` means every category. */
  category?: Inbox1Category | null
  /** Extra classes merged into the root element. */
  className?: string
  /** Record count of each view, shown next to the view name. */
  counts?: Partial<Record<'all' | Inbox1Category, number>>
  /** Entries of the current page or window, already filtered and in display order. */
  entries: Inbox1Entry[]
  /** Whether a filter or search is active; picks the no-result text instead of the empty one. */
  filtered?: boolean
  /** The active kind filter. */
  kindFilter?: Inbox1Kind | null
  /** Texts the component shows; any key left out keeps its pt-BR default. */
  labels?: Inbox1LabelsOverride
  /** The last mark-as-read failed; shows the error notice. */
  markError?: boolean
  /** Called with the new category when it changes. */
  onCategoryChange?: (category: Inbox1Category | null) => void
  /** Called with the new kind filter when the user changes it. */
  onKindFilterChange?: (kind: Inbox1Kind | null) => void
  /** Called with the ids of the entries the user marks as read. */
  onMarkRead?: (entryIds: string[]) => void
  /** Called with the record the user opens; rows and titles open only when set. */
  onOpen?: (entryId: string) => void
  /** Called with the new page when the user changes it. */
  onPageChange?: (page: number) => void
  /** Called with the entry id and the new read state when the user toggles it. */
  onReadChange?: (entryId: string, read: boolean) => void
  /** Called with the new read filter when the user changes it. */
  onReadFilterChange?: (filter: Inbox1ReadFilter | null) => void
  /** Called with the new received filter when the user changes it. */
  onReceivedFilterChange?: (filter: Inbox1ReceivedFilter | null) => void
  /** Called with the new selection when the user selects records; the select column shows only when set. */
  onSelectedIdsChange?: (entryIds: string[]) => void
  /** Called with the new sort when the user changes it. */
  onSortChange?: (sort: Inbox1Sort) => void
  /** Tone of each origin of an entry. */
  originColors?: Inbox1OriginColors
  /** Current page, starting at 1. */
  page?: number
  /** Number of pages. */
  pageCount?: number
  /** Records per page. */
  pageSize?: number
  /** The active read state filter; `null` means no filter. */
  readFilter?: Inbox1ReadFilter | null
  /** The active received time filter; `null` means no filter. */
  receivedFilter?: Inbox1ReceivedFilter | null
  /** Ids of the selected records; the block keeps them locally when absent. */
  selectedIds?: string[]
  /** The active sort; `null` means the default order. The block keeps it locally when absent. */
  sort?: Inbox1Sort
  /** Total number of records across every page. */
  total?: number
}
