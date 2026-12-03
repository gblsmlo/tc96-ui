import type { StatusCategory } from '@tc96/ui/lib/vocabulary'
import type { CollectionPaginationButtonLabels } from '@tc96/ui/patterns/collection-pagination/components/collection-pagination'
import type {
  DataCollectionFormatProps,
  DataCollectionLoadLabels,
  DataCollectionLoadProps,
  DataCollectionModeLabels,
  DataCollectionPerson,
  DataCollectionSavedView,
  DataCollectionSavedViewLabels,
  DataCollectionSettingsToolbarLabels,
} from '../shared/collection/types'

export type CrmContactsVariant = 'companies' | 'people'

export type CrmContactsMode = 'list' | 'table'

export type CrmContactsSort = 'created_desc' | 'name_asc' | 'name_desc'

export type CrmContactsArchived = 'exclude' | 'include' | 'only'

export type CrmContactsLeadStatus = 'lost' | 'open' | 'won'

export type CrmContactsSavedView = DataCollectionSavedView

export interface CrmContactsOption {
  id: string
  label: string
}

export interface CrmContactsContact {
  archived: boolean
  document: string | null
  id: string
  name: string
  phone: string | null
  tagIds: string[]
}

export interface CrmContactsPerson extends CrmContactsContact {
  email: string | null
}

export interface CrmContactsCompany extends CrmContactsContact {
  sectorId: string | null
}

export type CrmContactsRecord = CrmContactsCompany | CrmContactsPerson

export type CrmContactsPeopleColumnId =
  | 'document'
  | 'email'
  | 'name'
  | 'phone'
  | 'tags'

export type CrmContactsCompaniesColumnId =
  | 'document'
  | 'name'
  | 'phone'
  | 'sector'
  | 'tags'

interface CrmContactsVariantLabelsBase {
  create: string
  empty: string
  errorTitle: string
  loading: string
  noDocument: string
  noResult: string
  pagination: string
  search: string
  selectAll: string
  selectionActions: string
  title: string
  toolbar: string
}

export interface CrmContactsPeopleLabels extends CrmContactsVariantLabelsBase {
  columns: Record<CrmContactsPeopleColumnId, string>
}

export interface CrmContactsCompaniesLabels
  extends CrmContactsVariantLabelsBase {
  columns: Record<CrmContactsCompaniesColumnId, string>
}

export interface CrmContactsLabels
  extends Omit<DataCollectionLoadLabels, 'errorTitle' | 'loading'>,
    Pick<
      DataCollectionSettingsToolbarLabels,
      'clearFilters' | 'display' | 'filterCount'
    > {
  archive: string
  archived: string
  archivedFilter: string
  archivedOptions: Record<CrmContactsArchived, string>
  clearSelection: string
  companies: CrmContactsCompaniesLabels
  copyEmail: string
  filters: string
  leadFilter: string
  leadStatuses: Record<CrmContactsLeadStatus, string>
  allLeads: string
  modes: DataCollectionModeLabels
  noEmail: string
  noPhone: string
  noSector: string
  openRecord: (name: string) => string
  pageRange: (first: number, last: number, total: number) => string
  paginationButtons: CollectionPaginationButtonLabels
  people: CrmContactsPeopleLabels
  savedViews: DataCollectionSavedViewLabels
  savePreference: string
  selectRecord: (name: string) => string
  selectedCount: (count: number) => string
  setSector: string
  sort: string
  sortBy: string
  sorts: Record<CrmContactsSort, string>
  tags: string
  unarchive: string
  viewCountName: (label: string, count: number) => string
  viewList: string
}

type CrmContactsLabelGroup =
  | 'archivedOptions'
  | 'leadStatuses'
  | 'modes'
  | 'paginationButtons'
  | 'savedViews'
  | 'sorts'

type CrmContactsVariantLabelsOverride<TLabels extends { columns: object }> =
  Partial<Omit<TLabels, 'columns'>> & { columns?: Partial<TLabels['columns']> }

export type CrmContactsLabelsOverride = Partial<
  Omit<CrmContactsLabels, CrmContactsLabelGroup | CrmContactsVariant>
> & {
  [TGroup in CrmContactsLabelGroup]?: Partial<CrmContactsLabels[TGroup]>
} & {
  companies?: CrmContactsVariantLabelsOverride<CrmContactsCompaniesLabels>
  people?: CrmContactsVariantLabelsOverride<CrmContactsPeopleLabels>
}

interface CrmContactsBaseProps extends DataCollectionLoadProps {
  archivedFilter?: CrmContactsArchived | null
  className?: string
  counts?: Partial<Record<CrmContactsVariant, number>>
  filtered?: boolean
  labels?: CrmContactsLabelsOverride
  leadFilter?: CrmContactsLeadStatus | null
  mode?: CrmContactsMode
  onArchivedFilterChange?: (archived: CrmContactsArchived | null) => void
  onBulkArchive?: (recordIds: string[]) => void
  onBulkUnarchive?: (recordIds: string[]) => void
  onCreate?: () => void
  onLeadFilterChange?: (leadStatus: CrmContactsLeadStatus | null) => void
  onModeChange?: (mode: CrmContactsMode) => void
  onOpen?: (recordId: string) => void
  onPageChange?: (page: number) => void
  onSavedViewCreate?: () => void
  onSavedViewDelete?: (savedViewId: string) => void
  onSavedViewDuplicate?: (savedViewId: string) => void
  onSavedViewRename?: (savedViewId: string) => void
  onSavedViewSelect?: (savedViewId: string) => void
  onSavedViewUpdate?: () => void
  onSavePreference?: () => void
  onSearchChange?: (search: string) => void
  onSelectedIdsChange?: (recordIds: string[]) => void
  onSortChange?: (sort: CrmContactsSort) => void
  onTagFilterChange?: (tagIds: string[]) => void
  onVariantChange?: (variant: CrmContactsVariant) => void
  page?: number
  pageCount?: number
  pageSize?: number
  savedViewId?: string | null
  savedViewModified?: boolean
  savedViews?: CrmContactsSavedView[]
  savedViewsLoading?: boolean
  savedViewsPending?: boolean
  search?: string
  selectedIds?: string[]
  sort?: CrmContactsSort
  tagFilter?: string[]
  tags?: CrmContactsOption[]
  tagsLoading?: boolean
  total?: number
}

export interface CrmContactsPeopleProps extends CrmContactsBaseProps {
  /** The records of the current page, already filtered, sorted and in display order. */
  records: CrmContactsPerson[]
  /** Which collection the block shows. */
  variant: 'people'
}

export interface CrmContactsCompaniesProps extends CrmContactsBaseProps {
  /** Called with the ids of the selected records when the user runs the bulk sector change action; the action shows only when set. */
  onBulkSectorChange?: (recordIds: string[], sectorId: string) => void
  /** The records of the current page, already filtered, sorted and in display order. */
  records: CrmContactsCompany[]
  /** Sector catalog for the Setor column and the Definir setor action. */
  sectors?: CrmContactsOption[]
  /** Which collection the block shows. */
  variant: 'companies'
}

export type CrmContactsProps =
  | CrmContactsCompaniesProps
  | CrmContactsPeopleProps

export type CrmLeadsMode = 'kanban' | 'table'

export type CrmLeadsView = 'all'

export type CrmLeadsGroupBy = 'origin' | 'owner' | 'stage'

export type CrmLeadsSort = 'created' | 'next-action' | 'updated' | 'value'

export type CrmLeadsOrigin =
  | 'event'
  | 'existing-client'
  | 'other'
  | 'paid-ads'
  | 'referral'
  | 'social-media'
  | 'website'

export type CrmLeadsArchived = 'exclude' | 'include' | 'only'

export type CrmLeadsStatus = 'lost' | 'open' | 'won'

export type CrmLeadsFilterId =
  | 'archived'
  | 'origin'
  | 'owner'
  | 'stage'
  | 'tags'

export type CrmLeadsSavedView = DataCollectionSavedView

export type CrmLeadsPerson = DataCollectionPerson

export interface CrmLeadsOption {
  id: string
  label: string
}

export interface CrmLeadsStage extends CrmLeadsOption {
  inactive?: boolean
  category?: StatusCategory
}

export interface CrmLead {
  archived: boolean
  contact: string | null
  editable?: boolean
  id: string
  nextAction: string | null
  nextActionAt: string | null
  nextActionOverdue?: boolean
  origin: CrmLeadsOrigin
  ownerId: string | null
  stageId: string
  status: CrmLeadsStatus
  tagIds: string[]
  title: string
  valueCents: number | null
}

export type CrmLeadsColumnId =
  | 'contact'
  | 'nextAction'
  | 'nextActionAt'
  | 'origin'
  | 'owner'
  | 'stage'
  | 'tags'
  | 'title'
  | 'value'

export interface CrmLeadsLabels extends DataCollectionLoadLabels {
  activeFilters: (count: number) => string
  allTags: string
  archive: string
  archivedOptions: Record<CrmLeadsArchived, string>
  boardHasMore: string
  clearFilters: string
  clearSelection: string
  columns: Record<CrmLeadsColumnId, string>
  create: string
  createInStage: (stage: string) => string
  empty: string
  emptyColumn: string
  filter: string
  filterBy: Record<CrmLeadsFilterId, string>
  filterProperties: string
  group: string
  groupBy: string
  groupings: Record<CrmLeadsGroupBy, string>
  layout: string
  layoutBy: string
  modes: Record<CrmLeadsMode, string>
  moveToStage: string
  noContact: string
  noDeadline: string
  noNextAction: string
  noResult: string
  noValue: string
  openRecord: (title: string) => string
  origins: Record<CrmLeadsOrigin, string>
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
  sorts: Record<CrmLeadsSort, string>
  title: string
  toolbar: string
  unassigned: string
  viewCountName: (label: string, count: number) => string
  viewList: string
  views: Record<CrmLeadsView, string>
}

type CrmLeadsLabelGroup =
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

export type CrmLeadsLabelsOverride = Partial<
  Omit<CrmLeadsLabels, CrmLeadsLabelGroup>
> & {
  [TGroup in CrmLeadsLabelGroup]?: Partial<CrmLeadsLabels[TGroup]>
}

export interface CrmLeadsProps
  extends DataCollectionLoadProps,
    DataCollectionFormatProps {
  /** Whether archived records show: `null` or `exclude` hides them. */
  archivedFilter?: CrmLeadsArchived | null
  /** The board loaded only part of the leads; shows a notice above the toolbar. */
  boardHasMore?: boolean
  /** Extra classes merged into the root element. */
  className?: string
  /** Record count of each view, shown next to the view name. */
  counts?: Partial<Record<CrmLeadsView, number>>
  /** ISO currency code of the amounts, `BRL` by default. */
  currency?: string
  /** Whether a filter or search is active; picks the no-result text instead of the empty one. */
  filtered?: boolean
  /** The grouping of the records; `null` means no grouping. The block keeps it locally when absent. */
  groupBy?: CrmLeadsGroupBy
  /** Texts the component shows; any key left out keeps its pt-BR default. */
  labels?: CrmLeadsLabelsOverride
  /** The leads of the board and the table, one list for both modes. */
  leads: CrmLead[]
  /** The active layout. The block keeps it locally when absent. */
  mode?: CrmLeadsMode
  /** Called with the new archived filter when the user changes it. */
  onArchivedFilterChange?: (archived: CrmLeadsArchived | null) => void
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
  onGroupByChange?: (groupBy: CrmLeadsGroupBy) => void
  /** Called with the new layout when the user changes it. */
  onModeChange?: (mode: CrmLeadsMode) => void
  /** Called with the record the user opens; rows and titles open only when set. */
  onOpen?: (leadId: string) => void
  /** Called with the new origin when it changes. */
  onOriginChange?: (leadId: string, origin: CrmLeadsOrigin) => void
  /** Called with the new origin filter when the user changes it. */
  onOriginFilterChange?: (origin: CrmLeadsOrigin | null) => void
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
  onSortChange?: (sort: CrmLeadsSort) => void
  /** Called with the record id and the new stage when the user changes it; a board drop calls it and the card moves only when the records change. */
  onStageChange?: (leadId: string, stageId: string) => void
  /** Called with the new stage filter when the user changes it. */
  onStageFilterChange?: (stageId: string | null) => void
  /** Called with the new tag filter when the user changes it. */
  onTagFilterChange?: (tagIds: string[]) => void
  /** The active origin filter. */
  originFilter?: CrmLeadsOrigin | null
  /** Id of the owner the list is filtered by; `null` means every owner. */
  ownerFilter?: string | null
  /** Owner catalog for the Responsável filter and the owner cells. */
  owners?: CrmLeadsPerson[]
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
  savedViews?: CrmLeadsSavedView[]
  /** Shows skeleton rows in the saved view list while it loads. */
  savedViewsLoading?: boolean
  /** A saved view change is in flight; its actions show a pending state. */
  savedViewsPending?: boolean
  /** Ids of the selected records; the block keeps them locally when absent. */
  selectedIds?: string[]
  /** The active sort; `null` means the default order. The block keeps it locally when absent. */
  sort?: CrmLeadsSort
  /** Stages the list is filtered by; empty means every stage. */
  stageFilter?: string | null
  /** Total value of each stage, shown in its column title. */
  stageValues?: Partial<Record<string, number>>
  /** Stage catalog: one board column per active stage. */
  stages?: CrmLeadsStage[]
  /** Ids of the tags the list is filtered by; empty means no filter. */
  tagFilter?: string[]
  /** Tag catalog for the Tags column and the tag filter. */
  tags?: CrmLeadsOption[]
  /** Total number of records across every page. */
  total?: number
}

export type CrmProps =
  | ({
      /** The screen to show: `contacts` or `leads`. */
      context: 'contacts'
    } & CrmContactsProps)
  | ({
      /** The screen to show: `contacts` or `leads`. */
      context: 'leads'
    } & CrmLeadsProps)
