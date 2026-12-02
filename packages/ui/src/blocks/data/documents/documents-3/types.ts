import type { CollectionPaginationButtonLabels } from '@tc96/ui/patterns/collection-pagination/components/collection-pagination'
import type {
  DataCollectionLoadLabels,
  DataCollectionLoadProps,
  DataCollectionModeLabels,
  DataCollectionPerson,
  DataCollectionSavedView,
  DataCollectionSavedViewLabels,
  DataCollectionSettingsToolbarLabels,
} from '../../shared/collection/types'

export type Documents3Mode = 'gallery' | 'list' | 'table'

export type Documents3Kind = 'file' | 'link' | 'note' | 'page'

export type Documents3Type =
  | 'audio'
  | 'document'
  | 'image'
  | 'link'
  | 'note'
  | 'video'

export type Documents3View = 'all' | 'documents' | 'links' | 'media' | 'notes'

export type Documents3Access = 'private' | 'public' | 'shared'

export type Documents3Sort = 'name' | 'oldest'

export type Documents3GroupBy = 'pinned' | 'type'

export type Documents3PinnedGroup = 'pinned' | 'recent'

export type Documents3Person = DataCollectionPerson

export type Documents3SavedView = DataCollectionSavedView

export type Documents3TypeColors = Partial<Record<Documents3Type, string>>

export type Documents3Upload =
  | { progress: number; status: 'uploading' }
  | { error: string; status: 'failed' }

interface Documents3RecordBase {
  access: Documents3Access
  canDelete?: boolean
  canEdit?: boolean
  createdAt: string
  createdById: string | null
  id: string
  linkedTo: string | null
  name: string
  pinned: boolean
}

export interface Documents3FileRecord extends Documents3RecordBase {
  contentType: string
  kind: 'file'
  size: string | null
  upload?: Documents3Upload | null
}

export interface Documents3LinkRecord extends Documents3RecordBase {
  kind: 'link'
  site?: string | null
  url: string
}

export interface Documents3WrittenRecord extends Documents3RecordBase {
  excerpt?: string | null
  kind: 'note' | 'page'
}

export type Documents3Record =
  | Documents3FileRecord
  | Documents3LinkRecord
  | Documents3WrittenRecord

export type Documents3ColumnId =
  | 'access'
  | 'actions'
  | 'createdAt'
  | 'createdBy'
  | 'linkedTo'
  | 'name'
  | 'size'
  | 'type'

export interface Documents3Labels
  extends DataCollectionLoadLabels,
    DataCollectionSettingsToolbarLabels {
  access: Record<Documents3Access, string>
  actionsFor: (name: string) => string
  allTypes: string
  columns: Record<Documents3ColumnId, string>
  create: string
  createLink: string
  createNote: string
  createPage: string
  defaultSort: string
  delete: string
  download: string
  empty: Record<Documents3View, string>
  emptyGroup: string
  filters: string
  group: string
  groupBy: string
  groupings: Record<Documents3GroupBy, string>
  groupToggle: (group: string, collapsed: boolean) => string
  modes: Record<Documents3Mode, string>
  noCreator: string
  noDate: string
  noGrouping: string
  noLink: string
  noResult: string
  noSize: string
  open: string
  openRecord: (name: string) => string
  pageRange: (first: number, last: number, total: number) => string
  pagination: string
  paginationButtons: CollectionPaginationButtonLabels
  pin: string
  pinned: string
  pinnedGroups: Record<Documents3PinnedGroup, string>
  rename: string
  savedViews: DataCollectionSavedViewLabels
  savePreference: string
  search: string
  share: string
  sort: string
  sortBy: string
  sorts: Record<Documents3Sort, string>
  types: Record<Documents3Type, string>
  unpin: string
  upload: string
  uploadFailed: string
  uploading: (progress: number) => string
  uploadProgress: (name: string) => string
  viewCountName: (label: string, count: number) => string
  viewList: string
  views: Record<Documents3View, string>
}

type Documents3LabelGroup =
  | 'access'
  | 'columns'
  | 'empty'
  | 'groupings'
  | 'modes'
  | 'paginationButtons'
  | 'pinnedGroups'
  | 'savedViews'
  | 'sorts'
  | 'types'
  | 'views'

export type Documents3LabelsOverride = Partial<
  Omit<Documents3Labels, Documents3LabelGroup>
> & {
  [TGroup in Documents3LabelGroup]?: Partial<Documents3Labels[TGroup]>
}

export interface Documents3Props extends DataCollectionLoadProps {
  /** Extra classes merged into the root element. */
  className?: string
  /** Ids of the collapsed groups; the block keeps them locally when absent. */
  collapsedGroupIds?: string[]
  /** Record count of each view, shown next to the view name. */
  counts?: Partial<Record<Documents3View, number>>
  /** Whether a filter or search is active; picks the no-result text instead of the empty one. */
  filtered?: boolean
  /** The grouping of the records; `null` means no grouping. The block keeps it locally when absent. */
  groupBy?: Documents3GroupBy | null
  /** Texts the component shows; any key left out keeps its pt-BR default. */
  labels?: Documents3LabelsOverride
  /** BCP 47 locale used to format dates and numbers. */
  locale?: string
  /** The active layout. The block keeps it locally when absent. */
  mode?: Documents3Mode
  /** Called with the collapsed group ids when the user collapses or expands a group. */
  onCollapsedGroupIdsChange?: (groupIds: string[]) => void
  /** Called when the user chooses to create a link; the entry shows only when set. */
  onCreateLink?: () => void
  /** Called when the user chooses to create a note; the entry shows only when set. */
  onCreateNote?: () => void
  /** Called when the user chooses to create a page; the entry shows only when set. */
  onCreatePage?: () => void
  /** Called with the id of the record the user deletes; Excluir shows only when set. */
  onDelete?: (recordId: string) => void
  /** Called with the id of the record the user downloads; Baixar shows only when set. */
  onDownload?: (recordId: string) => void
  /** Called with the new grouping when the user changes it. */
  onGroupByChange?: (groupBy: Documents3GroupBy | null) => void
  /** Called with the new layout when the user changes it. */
  onModeChange?: (mode: Documents3Mode) => void
  /** Called with the record the user opens; rows and titles open only when set. */
  onOpen?: (recordId: string) => void
  /** Called with the new page when the user changes it. */
  onPageChange?: (page: number) => void
  /** Called with the new pinned when it changes. */
  onPinnedChange?: (recordId: string, pinned: boolean) => void
  /** Called with the id of the record the user renames; Renomear shows only when set. */
  onRename?: (recordId: string) => void
  /** Called when the user chooses to create a saved view; the action shows only when set. */
  onSavedViewCreate?: () => void
  /** Called when the user chooses to delete a saved view; the action shows only when set. */
  onSavedViewDelete?: (savedViewId: string) => void
  /** Called when the user chooses to duplicate a saved view; the action shows only when set. */
  onSavedViewDuplicate?: (savedViewId: string) => void
  /** Called when the user chooses to rename a saved view; the action shows only when set. */
  onSavedViewRename?: (savedViewId: string) => void
  /** Called when the user chooses to select a saved view; the action shows only when set. */
  onSavedViewSelect?: (savedViewId: string) => void
  /** Called when the user chooses to update a saved view; the action shows only when set. */
  onSavedViewUpdate?: () => void
  /** Called with the current settings when the user saves the preference; the action shows only when set. */
  onSavePreference?: () => void
  /** Called with the new search text when the user types; the search field shows only when set. */
  onSearchChange?: (search: string) => void
  /** Called with the id of the record the user shares; Compartilhar shows only when set. */
  onShare?: (recordId: string) => void
  /** Called with the new sort when the user changes it. */
  onSortChange?: (sort: Documents3Sort | null) => void
  /** Called with the new type filter when the user changes it. */
  onTypeFilterChange?: (types: Documents3Type[]) => void
  /** Called with the files the user picked or dropped; the upload entry shows only when set. */
  onUpload?: (files: File[]) => void
  /** Called with the new view when the user changes it. */
  onViewChange?: (view: Documents3View) => void
  /** Current page, starting at 1. */
  page?: number
  /** Number of pages. */
  pageCount?: number
  /** Records per page. */
  pageSize?: number
  /** People catalog for the owner, creator and avatar cells. */
  people?: Documents3Person[]
  /** The records of the current page, already filtered, sorted and in display order. */
  records: Documents3Record[]
  /** Id of the selected saved view; `null` means a base view. */
  savedViewId?: string | null
  /** The current settings differ from the selected saved view. */
  savedViewModified?: boolean
  /** Saved views listed after the base views. */
  savedViews?: Documents3SavedView[]
  /** Shows skeleton rows in the saved view list while it loads. */
  savedViewsLoading?: boolean
  /** A saved view change is in flight; its actions show a pending state. */
  savedViewsPending?: boolean
  /** The search text. The block keeps it locally when absent. */
  search?: string
  /** The active sort; `null` means the default order. The block keeps it locally when absent. */
  sort?: Documents3Sort | null
  /** IANA time zone dates are shown in; defaults to the viewer zone. */
  timeZone?: string
  /** Total number of records across every page. */
  total?: number
  /** Tone of each document type. */
  typeColors?: Documents3TypeColors
  /** The active type filter. */
  typeFilter?: Documents3Type[]
  /** File types the upload accepts. */
  uploadAccept?: string
  /** The selected view. The block keeps it locally when absent. */
  view?: Documents3View
}
