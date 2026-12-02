import type { CollectionPaginationButtonLabels } from '@tc96/ui/patterns/collection-pagination/components/collection-pagination'
import type { TagsPropertyLabels } from '@tc96/ui/patterns/properties/core'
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

export type LegalContext =
  | 'clients'
  | 'contracts'
  | 'deadlines'
  | 'fees'
  | 'matters'
  | 'monitoring'
  | 'publications'

export type LegalMode = 'kanban' | 'table'

export type LegalGroupBy = 'kind' | 'owner' | 'stage'

export type LegalTone = 'danger' | 'neutral' | 'warning'

export type LegalPerson = DataCollectionPerson

export type LegalSavedView = DataCollectionSavedView

export interface LegalOption {
  id: string
  label: string
}

export interface LegalToneText {
  label: string
  tone: LegalTone
}

export interface LegalRecordBase {
  id: string
  readOnly?: boolean
  title: string
}

export type LegalMatterKind = 'lawsuit' | 'matter'

export type LegalArea = 'civil' | 'consumer' | 'corporate' | 'labor' | 'tax'

export type LegalPole = 'defendant' | 'plaintiff' | 'third_party'

export type LegalSituation = 'active' | 'all' | 'closed'

export type LegalArchived = 'exclude' | 'include' | 'only'

export interface LegalPhase extends LegalOption {
  group?: string
  kind?: LegalMatterKind
}

export interface LegalMatter extends LegalRecordBase {
  archived: boolean
  area: LegalArea | null
  clients: string[]
  court: string | null
  instance: string | null
  kind: LegalMatterKind
  nextDeadline: LegalToneText | null
  number: string | null
  ownerId: string | null
  phaseId: string
  pole: LegalPole | null
  tagIds: string[]
}

export type LegalMatterColumnId =
  | 'area'
  | 'clients'
  | 'court'
  | 'deadline'
  | 'instance'
  | 'kind'
  | 'number'
  | 'owner'
  | 'phase'
  | 'pole'
  | 'tags'
  | 'title'

export type LegalMatterView = 'all' | 'lawsuit' | 'matter'

export type LegalMatterSort = 'owner' | 'phase' | 'title'

export type LegalDeadlineStatus =
  | 'cancelled'
  | 'done'
  | 'drafting'
  | 'filed'
  | 'missed'
  | 'no_action'
  | 'open'
  | 'proposed'

export interface LegalDeadline extends LegalRecordBase {
  clients: string[]
  daysLeft: LegalToneText | null
  fatalDate: string | null
  internalDate: string | null
  kind: string | null
  lawsuitTitle: string | null
  number: string | null
  ownerId: string | null
  status: LegalDeadlineStatus
}

export type LegalDeadlineColumnId =
  | 'clients'
  | 'daysLeft'
  | 'fatalDate'
  | 'internalDate'
  | 'kind'
  | 'lawsuit'
  | 'number'
  | 'owner'
  | 'status'
  | 'title'

export type LegalDeadlineView =
  | 'all'
  | 'awaiting-closure'
  | 'mine'
  | 'overdue'
  | 'proposed'
  | 'today'
  | 'unassigned'
  | 'week'

export type LegalDeadlineSort = 'fatalDate' | 'internalDate'

export type LegalContractType =
  | 'fees'
  | 'lease'
  | 'nda'
  | 'partnership'
  | 'services'

export type LegalContractStatus = 'draft' | 'expired' | 'review' | 'signed'

export interface LegalContract extends LegalRecordBase {
  amountCents: number | null
  clients: string[]
  code: string | null
  counterparty: string | null
  endsOn: string | null
  ownerId: string | null
  status: LegalContractStatus
  type: LegalContractType | null
}

export type LegalContractColumnId =
  | 'amount'
  | 'clients'
  | 'code'
  | 'counterparty'
  | 'endsOn'
  | 'owner'
  | 'status'
  | 'title'
  | 'type'

export type LegalContractView = 'all'

export type LegalContractSort = 'amount' | 'endsOn' | 'title'

export type LegalClientKind = 'company' | 'person'

export type LegalClientStatus =
  | 'active'
  | 'defaulting'
  | 'inactive'
  | 'prospect'

export interface LegalContact {
  email: string
  name: string
}

export interface LegalClient extends LegalRecordBase {
  activeCases: number
  clientSince: string | null
  contact: LegalContact | null
  contracts: number
  kind: LegalClientKind
  ownerId: string | null
  status: LegalClientStatus
}

export type LegalClientColumnId =
  | 'cases'
  | 'contact'
  | 'contracts'
  | 'kind'
  | 'owner'
  | 'since'
  | 'status'
  | 'title'

export type LegalClientView = 'all' | 'company' | 'person'

export type LegalClientSort = 'since' | 'title'

export interface LegalPublication extends LegalRecordBase {
  availableOn: string | null
  excerpt: string
  lawsuitTitle: string | null
  lawyers: string[]
  number: string | null
  tribunal: string
  wait: string | null
}

export type LegalPublicationColumnId =
  | 'availableOn'
  | 'excerpt'
  | 'lawsuit'
  | 'lawyers'
  | 'number'
  | 'title'
  | 'tribunal'
  | 'wait'

export type LegalPublicationView = 'all' | 'linked' | 'unlinked'

export type LegalPublicationSort = 'newest' | 'oldest'

export type LegalFeeStatus = 'active' | 'closed'

export type LegalBillingModel =
  | 'contingency'
  | 'fixed'
  | 'hourly'
  | 'other'
  | 'subscription'

export interface LegalFee extends LegalRecordBase {
  amountCents: number | null
  billingModel: LegalBillingModel | null
  clients: string[]
  ownerId: string | null
  status: LegalFeeStatus
}

export type LegalFeeColumnId =
  | 'amount'
  | 'billingModel'
  | 'clients'
  | 'owner'
  | 'status'
  | 'title'

export type LegalFeeView = 'all'

export type LegalFeeSort = 'amount' | 'title' | 'updated'

export type LegalMonitoringState = 'active' | 'failed' | 'off'

export interface LegalMonitoring extends LegalRecordBase {
  clients: string[]
  court: string | null
  lastCheckedAt: string | null
  lastError: string | null
  lastMovement: string | null
  number: string | null
  ownerId: string | null
  retryAt: string | null
  state: LegalMonitoringState
  unreadMovements: number
}

export type LegalMonitoringColumnId =
  | 'clients'
  | 'court'
  | 'lastChecked'
  | 'lastError'
  | 'lastMovement'
  | 'number'
  | 'owner'
  | 'retryAt'
  | 'state'
  | 'title'
  | 'unread'

export type LegalMonitoringView = 'all' | 'failed' | 'unread'

export type LegalMonitoringSort = 'lastChecked' | 'title'

export interface LegalContextLabels<
  TColumn extends string,
  TView extends string,
  TSort extends string,
> {
  columns: Record<TColumn, string>
  create: string
  empty: Record<TView, string>
  emptyGroup: string
  errorTitle: string
  loading: string
  noResult: Record<TView, string>
  openRecord: (title: string) => string
  pagination: string
  selectAll: string
  selectionActions: string
  sorts: Record<TSort, string>
  title: string
  toolbar: string
  viewCountName: (label: string, count: number) => string
  views: Record<TView, string>
}

export interface LegalContextLabelMap {
  clients: LegalContextLabels<
    LegalClientColumnId,
    LegalClientView,
    LegalClientSort
  >
  contracts: LegalContextLabels<
    LegalContractColumnId,
    LegalContractView,
    LegalContractSort
  >
  deadlines: LegalContextLabels<
    LegalDeadlineColumnId,
    LegalDeadlineView,
    LegalDeadlineSort
  >
  fees: LegalContextLabels<LegalFeeColumnId, LegalFeeView, LegalFeeSort>
  matters: LegalContextLabels<
    LegalMatterColumnId,
    LegalMatterView,
    LegalMatterSort
  >
  monitoring: LegalContextLabels<
    LegalMonitoringColumnId,
    LegalMonitoringView,
    LegalMonitoringSort
  >
  publications: LegalContextLabels<
    LegalPublicationColumnId,
    LegalPublicationView,
    LegalPublicationSort
  >
}

export interface LegalLabels
  extends Omit<DataCollectionLoadLabels, 'errorTitle' | 'loading'>,
    Omit<DataCollectionSettingsToolbarLabels, 'title' | 'toolbar'> {
  allClients: string
  allOwners: string
  allPoles: string
  allStages: string
  allTags: string
  archive: string
  archived: string
  archivedFilter: string
  archivedOptions: Record<LegalArchived, string>
  areas: Record<LegalArea, string>
  billingModels: Record<LegalBillingModel, string>
  clearSelection: string
  client: string
  clientKinds: Record<LegalClientKind, string>
  clientStatuses: Record<LegalClientStatus, string>
  contexts: LegalContextLabelMap
  contractStatuses: Record<LegalContractStatus, string>
  contractTypes: Record<LegalContractType, string>
  copyNumber: string
  createMatterKinds: Record<LegalMatterKind, string>
  createMatterName: string
  deadlineStatuses: Record<LegalDeadlineStatus, string>
  defaultSort: string
  feeStatuses: Record<LegalFeeStatus, string>
  filters: string
  group: string
  groupToggle: (group: string, collapsed: boolean) => string
  matterKindHints: Record<LegalMatterKind, string>
  matterKinds: Record<LegalMatterKind, string>
  modes: DataCollectionModeLabels
  monitoringStates: Record<LegalMonitoringState, string>
  noGrouping: string
  noValue: string
  owner: string
  pageRange: (first: number, last: number, total: number) => string
  paginationButtons: CollectionPaginationButtonLabels
  pole: string
  poles: Record<LegalPole, string>
  savedViews: DataCollectionSavedViewLabels
  savePreference: string
  selectRecord: (title: string) => string
  selectedCount: (count: number) => string
  situation: string
  situations: Record<LegalSituation, string>
  sort: string
  tagPicker: TagsPropertyLabels
  tags: string
  unarchive: string
  unassigned: string
  viewList: string
  visibleColumns: string
  visibleProperties: string
}

type LegalLabelGroup =
  | 'archivedOptions'
  | 'areas'
  | 'billingModels'
  | 'clientKinds'
  | 'clientStatuses'
  | 'contexts'
  | 'contractStatuses'
  | 'contractTypes'
  | 'createMatterKinds'
  | 'deadlineStatuses'
  | 'feeStatuses'
  | 'matterKindHints'
  | 'matterKinds'
  | 'modes'
  | 'monitoringStates'
  | 'paginationButtons'
  | 'poles'
  | 'savedViews'
  | 'situations'
  | 'tagPicker'

type LegalContextLabelGroup =
  | 'columns'
  | 'empty'
  | 'noResult'
  | 'sorts'
  | 'views'

export type LegalContextLabelsOverride<TLabels> = Partial<
  Omit<TLabels, LegalContextLabelGroup>
> & {
  [TGroup in LegalContextLabelGroup & keyof TLabels]?: Partial<TLabels[TGroup]>
}

export type LegalLabelsOverride = Partial<
  Omit<LegalLabels, LegalLabelGroup>
> & {
  [TGroup in Exclude<LegalLabelGroup, 'contexts'>]?: Partial<
    LegalLabels[TGroup]
  >
} & {
  contexts?: {
    [TContext in LegalContext]?: LegalContextLabelsOverride<
      LegalContextLabelMap[TContext]
    >
  }
}

export interface LegalPreference<
  TContext extends LegalContext = LegalContext,
  TColumn extends string = string,
  TSort extends string = string,
> {
  context: TContext
  groupBy: LegalGroupBy | null
  mode: LegalMode
  sort: TSort | null
  visibleColumns: TColumn[]
}

export interface LegalBaseProps<
  TContext extends LegalContext,
  TRecord extends LegalRecordBase,
  TColumn extends string,
  TView extends string,
  TSort extends string,
  TStage extends string,
> extends DataCollectionFormatProps,
    DataCollectionLoadProps {
  /** Extra classes merged into the root element. */
  className?: string
  /** Id of the client the list is filtered by; `null` means every client. */
  clientFilter?: string | null
  /** Client catalog for the Cliente filter and the client cells. */
  clients?: LegalOption[]
  /** Shows skeleton rows in the client catalog while it loads. */
  clientsLoading?: boolean
  /** Ids of the collapsed groups; the block keeps them locally when absent. */
  collapsedGroupIds?: string[]
  /** What the block or part is showing: the context of the record. */
  context: TContext
  /** Record count of each view, shown next to the view name. */
  counts?: Partial<Record<TView, number>>
  /** ISO currency code of the amounts, `BRL` by default. */
  currency?: string
  /** Whether a filter or search is active; picks the no-result text instead of the empty one. */
  filtered?: boolean
  /** The grouping of the records; `null` means no grouping. The block keeps it locally when absent. */
  groupBy?: LegalGroupBy | null
  /** Texts the component shows; any key left out keeps its pt-BR default. */
  labels?: LegalLabelsOverride
  /** The active layout. The block keeps it locally when absent. */
  mode?: LegalMode
  /** Layouts the block offers. */
  modes?: readonly LegalMode[]
  /** Called with the ids of the selected records when the user runs the bulk archive action; the action shows only when set. */
  onBulkArchive?: (recordIds: string[]) => void
  /** Called with the ids of the selected records when the user runs the bulk owner change action; the action shows only when set. */
  onBulkOwnerChange?: (recordIds: string[], ownerId: string) => void
  /** Called with the ids of the selected records when the user runs the bulk stage change action; the action shows only when set. */
  onBulkStageChange?: (recordIds: string[], stage: TStage) => void
  /** Called with the ids of the selected records when the user runs the bulk tag add action; the action shows only when set. */
  onBulkTagAdd?: (recordIds: string[], tagId: string) => void
  /** Called with the new client filter when the user changes it. */
  onClientFilterChange?: (clientId: string | null) => void
  /** Called with the collapsed group ids when the user collapses or expands a group. */
  onCollapsedGroupIdsChange?: (groupIds: string[]) => void
  /** Called when the user clicks the primary create action; the action shows only when set. */
  onCreate?: () => void
  /** Called with the new grouping when the user changes it. */
  onGroupByChange?: (groupBy: LegalGroupBy | null) => void
  /** Called with the new layout when the user changes it. */
  onModeChange?: (mode: LegalMode) => void
  /** Called with the record the user opens; rows and titles open only when set. */
  onOpen?: (recordId: string) => void
  /** Called with the record id and the new owner id when the user changes it. */
  onOwnerChange?: (recordId: string, ownerId: string) => void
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
  onSavedViewSelect?: (savedViewId: string) => void
  /** Called when the user chooses to update a saved view; the action shows only when set. */
  onSavedViewUpdate?: () => void
  /** Called with the current settings when the user saves the preference; the action shows only when set. */
  onSavePreference?: (
    preference: LegalPreference<TContext, TColumn, TSort>,
  ) => void
  /** Called with the new selection when the user selects records; the select column shows only when set. */
  onSelectedIdsChange?: (recordIds: string[]) => void
  /** Called with the new sort when the user changes it. */
  onSortChange?: (sort: TSort | null) => void
  /** Called with the record id and the new stage when the user changes it; a board drop calls it and the card moves only when the records change. */
  onStageChange?: (recordId: string, stage: TStage) => void
  /** Called with the new stage filter when the user changes it. */
  onStageFilterChange?: (stages: TStage[]) => void
  /** Called with the new tag filter when the user changes it. */
  onTagFilterChange?: (tagIds: string[]) => void
  /** Called with the new tag ids when the user changes them. */
  onTagsChange?: (recordId: string, tagIds: string[]) => void
  /** Called with the new view when the user changes it. */
  onViewChange?: (view: TView) => void
  /** Called with the new visible column ids when the user changes them. */
  onVisibleColumnsChange?: (columns: TColumn[]) => void
  /** Id of the owner the list is filtered by; `null` means every owner. */
  ownerFilter?: string | null
  /** Owner catalog for the Responsável filter and the owner cells. */
  owners?: LegalPerson[]
  /** Shows skeleton rows in the owner catalog while it loads. */
  ownersLoading?: boolean
  /** Current page, starting at 1. */
  page?: number
  /** Number of pages. */
  pageCount?: number
  /** Records per page. */
  pageSize?: number
  /** The records of the current page, already filtered, sorted and in display order. */
  records: TRecord[]
  /** Id of the selected saved view; `null` means a base view. */
  savedViewId?: string | null
  /** The current settings differ from the selected saved view. */
  savedViewModified?: boolean
  /** Saved views listed after the base views. */
  savedViews?: LegalSavedView[]
  /** Shows skeleton rows in the saved view list while it loads. */
  savedViewsLoading?: boolean
  /** A saved view change is in flight; its actions show a pending state. */
  savedViewsPending?: boolean
  /** Ids of the selected records; the block keeps them locally when absent. */
  selectedIds?: string[]
  /** The active sort; `null` means the default order. The block keeps it locally when absent. */
  sort?: TSort | null
  /** Stages the list is filtered by; empty means every stage. */
  stageFilter?: TStage[]
  /** Ids of the tags the list is filtered by; empty means no filter. */
  tagFilter?: string[]
  /** Tag catalog for the Tags column and the tag filter. */
  tags?: LegalOption[]
  /** Shows skeleton rows in the tag catalog while it loads. */
  tagsLoading?: boolean
  /** Total number of records across every page. */
  total?: number
  /** The selected view. The block keeps it locally when absent. */
  view?: TView
  /** Ids of the visible columns; the title column is always visible. */
  visibleColumns?: readonly TColumn[]
}

export interface LegalMatterExtraProps {
  /** Whether archived records show: `null` or `exclude` hides them. */
  archivedFilter?: LegalArchived | null
  /** Called with the new archived filter when the user changes it. */
  onArchivedFilterChange?: (archived: LegalArchived | null) => void
  /** Called with the new pole filter when the user changes it. */
  onPoleFilterChange?: (pole: LegalPole | null) => void
  /** Called with the new situation filter when the user changes it. */
  onSituationFilterChange?: (situation: LegalSituation | null) => void
  /** Called with the ids of the selected records when the user runs the bulk unarchive action; the action shows only when set. */
  onBulkUnarchive?: (recordIds: string[]) => void
  /** Phase catalog for the Fase column and the Kanban. */
  phases?: LegalPhase[]
  /** Shows skeleton rows in the phase catalog while it loads. */
  phasesLoading?: boolean
  /** The active pole filter. */
  poleFilter?: LegalPole | null
  /** The active situation filter. */
  situationFilter?: LegalSituation | null
}

export interface LegalMattersProps
  extends Omit<
      LegalBaseProps<
        'matters',
        LegalMatter,
        LegalMatterColumnId,
        LegalMatterView,
        LegalMatterSort,
        string
      >,
      'onCreate'
    >,
    LegalMatterExtraProps {
  /** Called when the user clicks the primary create action; the action shows only when set. */
  onCreate?: (kind: LegalMatterKind) => void
}

export type LegalDeadlinesProps = LegalBaseProps<
  'deadlines',
  LegalDeadline,
  LegalDeadlineColumnId,
  LegalDeadlineView,
  LegalDeadlineSort,
  LegalDeadlineStatus
>

export type LegalContractsProps = LegalBaseProps<
  'contracts',
  LegalContract,
  LegalContractColumnId,
  LegalContractView,
  LegalContractSort,
  LegalContractStatus
>

export type LegalClientsProps = LegalBaseProps<
  'clients',
  LegalClient,
  LegalClientColumnId,
  LegalClientView,
  LegalClientSort,
  LegalClientStatus
>

export type LegalPublicationsProps = LegalBaseProps<
  'publications',
  LegalPublication,
  LegalPublicationColumnId,
  LegalPublicationView,
  LegalPublicationSort,
  never
>

export type LegalFeesProps = LegalBaseProps<
  'fees',
  LegalFee,
  LegalFeeColumnId,
  LegalFeeView,
  LegalFeeSort,
  LegalFeeStatus
>

export type LegalMonitoringProps = LegalBaseProps<
  'monitoring',
  LegalMonitoring,
  LegalMonitoringColumnId,
  LegalMonitoringView,
  LegalMonitoringSort,
  LegalMonitoringState
>

export type LegalProps =
  | LegalClientsProps
  | LegalContractsProps
  | LegalDeadlinesProps
  | LegalFeesProps
  | LegalMattersProps
  | LegalMonitoringProps
  | LegalPublicationsProps
