import type {
  DataCollectionFormatProps,
  DataCollectionLoadLabels,
  DataCollectionLoadProps,
  DataCollectionPerson,
  DataCollectionSavedView,
  DataCollectionSavedViewLabels,
} from '../../shared/collection/types'

export type Documents4Mode = 'gallery' | 'list' | 'table'

export type Documents4Kind = 'file' | 'link' | 'note'

export type Documents4Type =
  | 'audio'
  | 'document'
  | 'image'
  | 'link'
  | 'note'
  | 'video'

export type Documents4Sort = 'name' | 'owner' | 'type' | 'updated'

export type Documents4GroupBy = 'owner' | 'type'

export type Documents4FilterId = 'owner' | 'type'

export type Documents4Person = DataCollectionPerson

export type Documents4SavedView = DataCollectionSavedView

export type Documents4TypeColors = Partial<Record<Documents4Type, string>>

export interface Documents4Record {
  canDelete?: boolean
  id: string
  kind: Documents4Kind
  name: string
  ownerId: string | null
  pinned: boolean
  previewUrl?: string | null
  size?: string | null
  type: Documents4Type
  updatedAt: string
}

export type Documents4ColumnId =
  | 'actions'
  | 'name'
  | 'owner'
  | 'size'
  | 'type'
  | 'updated'

export interface Documents4Labels extends DataCollectionLoadLabels {
  actionsFor: (name: string) => string
  activeFilters: (count: number) => string
  clearFilters: string
  clearSelection: string
  columns: Record<Documents4ColumnId, string>
  create: string
  createLink: string
  createNote: string
  delete: string
  download: string
  empty: string
  filter: string
  filterBy: Record<Documents4FilterId, string>
  filterProperties: string
  group: string
  groupBy: string
  groupings: Record<Documents4GroupBy | 'none', string>
  groupToggle: (group: string, collapsed: boolean) => string
  layout: string
  layoutBy: string
  modes: Record<Documents4Mode, string>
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
  sort: string
  sortBy: string
  sorts: Record<Documents4Sort, string>
  title: string
  toolbar: string
  types: Record<Documents4Type, string>
  unpin: string
  unpinRecord: (name: string) => string
  upload: string
  viewList: string
}

type Documents4LabelGroup =
  | 'columns'
  | 'filterBy'
  | 'groupings'
  | 'modes'
  | 'savedViews'
  | 'sorts'
  | 'types'

export type Documents4LabelsOverride = Partial<
  Omit<Documents4Labels, Documents4LabelGroup>
> & {
  [TGroup in Documents4LabelGroup]?: Partial<Documents4Labels[TGroup]>
}

export interface Documents4Props
  extends DataCollectionLoadProps,
    DataCollectionFormatProps {
  /** Extra classes merged into the root element. */
  className?: string
  /** Ids of the collapsed groups; the block keeps them locally when absent. */
  collapsedGroupIds?: string[]
  /** Whether a filter or search is active; picks the no-result text instead of the empty one. */
  filtered?: boolean
  /** The grouping of the records; `null` means no grouping. The block keeps it locally when absent. */
  groupBy?: Documents4GroupBy | null
  /** Texts the component shows; any key left out keeps its pt-BR default. */
  labels?: Documents4LabelsOverride
  /** The active layout. The block keeps it locally when absent. */
  mode?: Documents4Mode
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
  onGroupByChange?: (groupBy: Documents4GroupBy | null) => void
  /** Called with the new layout when the user changes it. */
  onModeChange?: (mode: Documents4Mode) => void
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
  onSortChange?: (sort: Documents4Sort) => void
  /** Called with the new type filter when the user changes it. */
  onTypeFilterChange?: (type: Documents4Type | null) => void
  /** Called with the files the user picked or dropped; the upload entry shows only when set. */
  onUpload?: (files: File[]) => void
  /** Id of the owner the list is filtered by; `null` means every owner. */
  ownerFilter?: string | null
  /** People catalog for the owner, creator and avatar cells. */
  people?: Documents4Person[]
  /** The records of the current page, already filtered, sorted and in display order. */
  records: Documents4Record[]
  /** Id of the selected saved view; `null` means a base view. */
  savedViewId?: string | null
  /** The current settings differ from the selected saved view. */
  savedViewModified?: boolean
  /** Saved views listed after the base views. */
  savedViews?: Documents4SavedView[]
  /** Shows skeleton rows in the saved view list while it loads. */
  savedViewsLoading?: boolean
  /** A saved view change is in flight; its actions show a pending state. */
  savedViewsPending?: boolean
  /** Ids of the selected records; the block keeps them locally when absent. */
  selectedIds?: string[]
  /** The active sort; `null` means the default order. The block keeps it locally when absent. */
  sort?: Documents4Sort
  /** Tone of each document type. */
  typeColors?: Documents4TypeColors
  /** The active type filter. */
  typeFilter?: Documents4Type | null
  /** File types the upload accepts. */
  uploadAccept?: string
}
