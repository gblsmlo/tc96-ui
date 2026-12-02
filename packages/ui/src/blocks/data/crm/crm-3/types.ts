import type { StatusCategory } from '@tc96/ui/lib/vocabulary'
import type { CollectionPaginationButtonLabels } from '@tc96/ui/patterns/collection-pagination/components/collection-pagination'
import type {
  DataCollectionFormatProps,
  DataCollectionLoadLabels,
  DataCollectionLoadProps,
  DataCollectionPerson,
  DataCollectionSavedView,
  DataCollectionSavedViewLabels,
} from '../../shared/collection/types'

export type Crm3Mode = 'kanban' | 'table'

export type Crm3View = 'all'

export type Crm3GroupBy = 'origin' | 'owner' | 'stage'

export type Crm3Sort = 'created' | 'next-action' | 'updated' | 'value'

export type Crm3Origin =
  | 'event'
  | 'existing-client'
  | 'other'
  | 'paid-ads'
  | 'referral'
  | 'social-media'
  | 'website'

export type Crm3Archived = 'exclude' | 'include' | 'only'

export type Crm3Status = 'lost' | 'open' | 'won'

export type Crm3FilterId = 'archived' | 'origin' | 'owner' | 'stage' | 'tags'

export type Crm3SavedView = DataCollectionSavedView

export type Crm3Person = DataCollectionPerson

export interface Crm3Option {
  id: string
  label: string
}

export interface Crm3Stage extends Crm3Option {
  inactive?: boolean
  category?: StatusCategory
}

export interface Crm3Lead {
  archived: boolean
  contact: string | null
  editable?: boolean
  id: string
  nextAction: string | null
  nextActionAt: string | null
  nextActionOverdue?: boolean
  origin: Crm3Origin
  ownerId: string | null
  stageId: string
  status: Crm3Status
  tagIds: string[]
  title: string
  valueCents: number | null
}

export type Crm3ColumnId =
  | 'contact'
  | 'nextAction'
  | 'nextActionAt'
  | 'origin'
  | 'owner'
  | 'stage'
  | 'tags'
  | 'title'
  | 'value'

export interface Crm3Labels extends DataCollectionLoadLabels {
  activeFilters: (count: number) => string
  allTags: string
  archive: string
  archivedOptions: Record<Crm3Archived, string>
  boardHasMore: string
  clearFilters: string
  clearSelection: string
  columns: Record<Crm3ColumnId, string>
  create: string
  createInStage: (stage: string) => string
  empty: string
  emptyColumn: string
  filter: string
  filterBy: Record<Crm3FilterId, string>
  filterProperties: string
  group: string
  groupBy: string
  groupings: Record<Crm3GroupBy, string>
  layout: string
  layoutBy: string
  modes: Record<Crm3Mode, string>
  moveToStage: string
  noContact: string
  noDeadline: string
  noNextAction: string
  noResult: string
  noValue: string
  openRecord: (title: string) => string
  origins: Record<Crm3Origin, string>
  pageRange: (first: number, last: number, total: number) => string
  pagination: string
  paginationButtons: CollectionPaginationButtonLabels
  savedViews: DataCollectionSavedViewLabels
  selectAll: string
  selectRecord: (title: string) => string
  selectedCount: (count: number) => string
  selectionActions: string
  sort: string
  sortBy: string
  sorts: Record<Crm3Sort, string>
  title: string
  toolbar: string
  unassigned: string
  viewCountName: (label: string, count: number) => string
  viewList: string
  views: Record<Crm3View, string>
}

type Crm3LabelGroup =
  | 'archivedOptions'
  | 'columns'
  | 'filterBy'
  | 'groupings'
  | 'modes'
  | 'origins'
  | 'paginationButtons'
  | 'savedViews'
  | 'sorts'
  | 'views'

export type Crm3LabelsOverride = Partial<Omit<Crm3Labels, Crm3LabelGroup>> & {
  [TGroup in Crm3LabelGroup]?: Partial<Crm3Labels[TGroup]>
}

export interface Crm3Props
  extends DataCollectionLoadProps,
    DataCollectionFormatProps {
  /** Whether archived records show: `null` or `exclude` hides them. */
  archivedFilter?: Crm3Archived | null
  /** The board loaded only part of the leads; shows a notice above the toolbar. */
  boardHasMore?: boolean
  /** Extra classes merged into the root element. */
  className?: string
  /** Record count of each view, shown next to the view name. */
  counts?: Partial<Record<Crm3View, number>>
  /** ISO currency code of the amounts, `BRL` by default. */
  currency?: string
  /** Whether a filter or search is active; picks the no-result text instead of the empty one. */
  filtered?: boolean
  /** The grouping of the records; `null` means no grouping. The block keeps it locally when absent. */
  groupBy?: Crm3GroupBy
  /** Texts the component shows; any key left out keeps its pt-BR default. */
  labels?: Crm3LabelsOverride
  /** The leads of the board and the table, one list for both modes. */
  leads: Crm3Lead[]
  /** The active layout. The block keeps it locally when absent. */
  mode?: Crm3Mode
  /** Called with the new archived filter when the user changes it. */
  onArchivedFilterChange?: (archived: Crm3Archived | null) => void
  /** Called with the ids of the selected records when the user runs the bulk archive action; the action shows only when set. */
  onBulkArchive?: (leadIds: string[]) => void
  /** Called with the ids of the selected records when the user runs the bulk owner change action; the action shows only when set. */
  onBulkOwnerChange?: (leadIds: string[], ownerId: string) => void
  /** Called with the ids of the selected records when the user runs the bulk stage change action; the action shows only when set. */
  onBulkStageChange?: (leadIds: string[], stageId: string) => void
  /** Called when the user clicks the primary create action; the action shows only when set. */
  onCreate?: () => void
  /** Called with the stage id when the user creates a lead in a column; Novo lead em shows only when set. */
  onCreateInStage?: (stageId: string) => void
  /** Called with the new grouping when the user changes it. */
  onGroupByChange?: (groupBy: Crm3GroupBy) => void
  /** Called with the new layout when the user changes it. */
  onModeChange?: (mode: Crm3Mode) => void
  /** Called with the record the user opens; rows and titles open only when set. */
  onOpen?: (leadId: string) => void
  /** Called with the new origin when it changes. */
  onOriginChange?: (leadId: string, origin: Crm3Origin) => void
  /** Called with the new origin filter when the user changes it. */
  onOriginFilterChange?: (origin: Crm3Origin | null) => void
  /** Called with the record id and the new owner id when the user changes it. */
  onOwnerChange?: (leadId: string, ownerId: string) => void
  /** Called with the new owner id, or `null`, when the user changes the owner filter. */
  onOwnerFilterChange?: (ownerId: string | null) => void
  /** Called with the new page when the user changes it. */
  onPageChange?: (page: number) => void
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
  onSelectedIdsChange?: (leadIds: string[]) => void
  /** Called with the new sort when the user changes it. */
  onSortChange?: (sort: Crm3Sort) => void
  /** Called with the record id and the new stage when the user changes it; a board drop calls it and the card moves only when the records change. */
  onStageChange?: (leadId: string, stageId: string) => void
  /** Called with the new stage filter when the user changes it. */
  onStageFilterChange?: (stageId: string | null) => void
  /** Called with the new tag filter when the user changes it. */
  onTagFilterChange?: (tagIds: string[]) => void
  /** The active origin filter. */
  originFilter?: Crm3Origin | null
  /** Id of the owner the list is filtered by; `null` means every owner. */
  ownerFilter?: string | null
  /** Owner catalog for the Responsável filter and the owner cells. */
  owners?: Crm3Person[]
  /** Current page, starting at 1. */
  page?: number
  /** Number of pages. */
  pageCount?: number
  /** Records per page. */
  pageSize?: number
  /** Id of the selected saved view; `null` means a base view. */
  savedViewId?: string | null
  /** The current settings differ from the selected saved view. */
  savedViewModified?: boolean
  /** Saved views listed after the base views. */
  savedViews?: Crm3SavedView[]
  /** Shows skeleton rows in the saved view list while it loads. */
  savedViewsLoading?: boolean
  /** A saved view change is in flight; its actions show a pending state. */
  savedViewsPending?: boolean
  /** Ids of the selected records; the block keeps them locally when absent. */
  selectedIds?: string[]
  /** The active sort; `null` means the default order. The block keeps it locally when absent. */
  sort?: Crm3Sort
  /** Stages the list is filtered by; empty means every stage. */
  stageFilter?: string | null
  /** Total value of each stage, shown in its column title. */
  stageValues?: Partial<Record<string, number>>
  /** Stage catalog: one board column per active stage. */
  stages?: Crm3Stage[]
  /** Ids of the tags the list is filtered by; empty means no filter. */
  tagFilter?: string[]
  /** Tag catalog for the Tags column and the tag filter. */
  tags?: Crm3Option[]
  /** Total number of records across every page. */
  total?: number
}
