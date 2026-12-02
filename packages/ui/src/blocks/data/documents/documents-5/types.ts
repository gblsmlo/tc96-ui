import type {
  DataCollectionFormatProps,
  DataCollectionLoadLabels,
  DataCollectionLoadProps,
  DataCollectionPerson,
  DataCollectionSavedView,
  DataCollectionSavedViewLabels,
} from '../../shared/collection/types'

export type Documents5Mode = 'gallery' | 'list' | 'table'

export type Documents5Kind = 'file' | 'link' | 'note'

export type Documents5Type =
  | 'audio'
  | 'document'
  | 'image'
  | 'link'
  | 'note'
  | 'video'

export type Documents5Sort = 'name' | 'owner' | 'type' | 'updated'

export type Documents5GroupBy = 'owner' | 'type'

export type Documents5FilterId = 'owner' | 'type'

export type Documents5Person = DataCollectionPerson

export type Documents5SavedView = DataCollectionSavedView

export type Documents5TypeColors = Partial<Record<Documents5Type, string>>

export interface Documents5Record {
  canDelete?: boolean
  id: string
  kind: Documents5Kind
  name: string
  ownerId: string | null
  pinned: boolean
  previewUrl?: string | null
  size?: string | null
  type: Documents5Type
  updatedAt: string
}

export type Documents5ColumnId =
  | 'actions'
  | 'name'
  | 'owner'
  | 'size'
  | 'type'
  | 'updated'

export interface Documents5Labels extends DataCollectionLoadLabels {
  actionsFor: (name: string) => string
  clearFilters: string
  clearSelection: string
  columns: Record<Documents5ColumnId, string>
  create: string
  createLink: string
  createNote: string
  delete: string
  download: string
  empty: string
  display: string
  filterBy: Record<Documents5FilterId, string>
  filterCount: (label: string, count: number) => string
  filters: string
  groupBy: string
  groupings: Record<Documents5GroupBy | 'none', string>
  groupToggle: (group: string, collapsed: boolean) => string
  modes: Record<Documents5Mode, string>
  noOwner: string
  noResult: string
  noSize: string
  open: string
  openRecord: (name: string) => string
  pin: string
  pinned: string
  pinnedMark: string
  savedViews: DataCollectionSavedViewLabels
  selectAll: string
  selectedCount: (count: number) => string
  selectionActions: string
  selectRecord: (name: string) => string
  sortBy: string
  sorts: Record<Documents5Sort, string>
  title: string
  toolbar: string
  types: Record<Documents5Type, string>
  unpin: string
  unpinRecord: (name: string) => string
  upload: string
  viewList: string
}

type Documents5LabelGroup =
  | 'columns'
  | 'filterBy'
  | 'groupings'
  | 'modes'
  | 'savedViews'
  | 'sorts'
  | 'types'

export type Documents5LabelsOverride = Partial<
  Omit<Documents5Labels, Documents5LabelGroup>
> & {
  [TGroup in Documents5LabelGroup]?: Partial<Documents5Labels[TGroup]>
}

export interface Documents5Props
  extends DataCollectionLoadProps,
    DataCollectionFormatProps {
  /** Extra classes merged into the root element. */
  className?: string
  /** Ids of the collapsed groups; the block keeps them locally when absent. */
  collapsedGroupIds?: string[]
  /** Whether a filter or search is active; picks the no-result text instead of the empty one. */
  filtered?: boolean
  /** The grouping of the records; `null` means no grouping. The block keeps it locally when absent. */
  groupBy?: Documents5GroupBy | null
  /** Texts the component shows; any key left out keeps its pt-BR default. */
  labels?: Documents5LabelsOverride
  /** The active layout. The block keeps it locally when absent. */
  mode?: Documents5Mode
  /** Called with the ids of the selected records when the user runs the bulk delete action; the action shows only when set. */
  onBulkDelete?: (recordIds: string[]) => void
  /** Called with the ids of the selected records when the user runs the bulk download action; the action shows only when set. */
  onBulkDownload?: (recordIds: string[]) => void
  /** Called with the ids of the selected records when the user runs the bulk pinned change action; the action shows only when set. */
  onBulkPinnedChange?: (recordIds: string[], pinned: boolean) => void
  /** Called with the collapsed group ids when the user collapses or expands a group. */
  onCollapsedGroupIdsChange?: (groupIds: string[]) => void
  /** Called when the user chooses to create a link; the entry shows only when set. */
  onCreateLink?: () => void
  /** Called when the user chooses to create a note; the entry shows only when set. */
  onCreateNote?: () => void
  /** Called with the id of the record the user deletes; Excluir shows only when set. */
  onDelete?: (recordId: string) => void
  /** Called with the id of the record the user downloads; Baixar shows only when set. */
  onDownload?: (recordId: string) => void
  /** Called with the new grouping when the user changes it. */
  onGroupByChange?: (groupBy: Documents5GroupBy | null) => void
  /** Called with the new layout when the user changes it. */
  onModeChange?: (mode: Documents5Mode) => void
  /** Called with the record the user opens; rows and titles open only when set. */
  onOpen?: (recordId: string) => void
  /** Called with the new owner id, or `null`, when the user changes the owner filter. */
  onOwnerFilterChange?: (ownerId: string | null) => void
  /** Called with the new pinned when it changes. */
  onPinnedChange?: (recordId: string, pinned: boolean) => void
  /** Called when the user chooses to create a saved view; the action shows only when set. */
  onSavedViewCreate?: () => void
  /** Called when the user chooses to delete a saved view; the action shows only when set. */
  onSavedViewDelete?: (savedViewId: string) => void
  /** Called when the user chooses to duplicate a saved view; the action shows only when set. */
  onSavedViewDuplicate?: (savedViewId: string) => void
  /** Called when the user chooses to rename a saved view; the action shows only when set. */
  onSavedViewRename?: (savedViewId: string) => void
  /** Called when the user chooses to select a saved view; the action shows only when set. */
  onSavedViewSelect?: (savedViewId: string | null) => void
  /** Called when the user chooses to update a saved view; the action shows only when set. */
  onSavedViewUpdate?: () => void
  /** Called with the new selection when the user selects records; the select column shows only when set. */
  onSelectedIdsChange?: (recordIds: string[]) => void
  /** Called with the new sort when the user changes it. */
  onSortChange?: (sort: Documents5Sort) => void
  /** Called with the new type filter when the user changes it. */
  onTypeFilterChange?: (type: Documents5Type | null) => void
  /** Called with the files the user picked or dropped; the upload entry shows only when set. */
  onUpload?: (files: File[]) => void
  /** Id of the owner the list is filtered by; `null` means every owner. */
  ownerFilter?: string | null
  /** People catalog for the owner, creator and avatar cells. */
  people?: Documents5Person[]
  /** Records of the pinned strip above the list. */
  pinnedRecords?: Documents5Record[]
  /** The records of the current page, already filtered, sorted and in display order. */
  records: Documents5Record[]
  /** Id of the selected saved view; `null` means a base view. */
  savedViewId?: string | null
  /** The current settings differ from the selected saved view. */
  savedViewModified?: boolean
  /** Saved views listed after the base views. */
  savedViews?: Documents5SavedView[]
  /** Shows skeleton rows in the saved view list while it loads. */
  savedViewsLoading?: boolean
  /** A saved view change is in flight; its actions show a pending state. */
  savedViewsPending?: boolean
  /** Ids of the selected records; the block keeps them locally when absent. */
  selectedIds?: string[]
  /** The active sort; `null` means the default order. The block keeps it locally when absent. */
  sort?: Documents5Sort
  /** Tone of each document type. */
  typeColors?: Documents5TypeColors
  /** The active type filter. */
  typeFilter?: Documents5Type | null
  /** File types the upload accepts. */
  uploadAccept?: string
}
