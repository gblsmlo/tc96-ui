import type { Icon as PhosphorIcon } from '@phosphor-icons/react'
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

export interface LegalFilter {
  allLabel?: string
  icon?: PhosphorIcon
  id: string
  label: string
  loading?: boolean
  onValueChange: (value: string | null) => void
  options: readonly LegalOption[]
  value: string | null
}

export interface LegalRecordAction {
  disabled?: boolean
  id: string
  label: string
  onSelect: () => void
  variant?: 'default' | 'destructive'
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
  actions: string
  allClients: string
  allValues: string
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
  loadMore: string
  loadMoreError: string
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
  recordActions: (title: string) => string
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
  className?: string
  clientFilter?: string | null
  clients?: LegalOption[]
  clientsLoading?: boolean
  collapsedGroupIds?: string[]
  context: TContext
  counts?: Partial<Record<TView, number>>
  currency?: string
  filtered?: boolean
  filters?: readonly LegalFilter[]
  groupBy?: LegalGroupBy | null
  hasMore?: boolean
  labels?: LegalLabelsOverride
  loadingMore?: boolean
  loadMoreError?: boolean
  mode?: LegalMode
  modes?: readonly LegalMode[]
  onBulkArchive?: (recordIds: string[]) => void
  onBulkOwnerChange?: (recordIds: string[], ownerId: string) => void
  onBulkStageChange?: (recordIds: string[], stage: TStage) => void
  onBulkTagAdd?: (recordIds: string[], tagId: string) => void
  onClientFilterChange?: (clientId: string | null) => void
  onCollapsedGroupIdsChange?: (groupIds: string[]) => void
  onCreate?: () => void
  onGroupByChange?: (groupBy: LegalGroupBy | null) => void
  onLoadMore?: () => void
  onModeChange?: (mode: LegalMode) => void
  onOpen?: (recordId: string) => void
  onOwnerChange?: (recordId: string, ownerId: string) => void
  onOwnerFilterChange?: (ownerId: string | null) => void
  onPageChange?: (page: number) => void
  onSavedViewCreate?: () => void
  onSavedViewDelete?: (savedViewId: string) => void
  onSavedViewDuplicate?: (savedViewId: string) => void
  onSavedViewRename?: (savedViewId: string) => void
  onSavedViewSelect?: (savedViewId: string) => void
  onSavedViewUpdate?: () => void
  onSavePreference?: (
    preference: LegalPreference<TContext, TColumn, TSort>,
  ) => void
  onSelectedIdsChange?: (recordIds: string[]) => void
  onSortChange?: (sort: TSort | null) => void
  onStageChange?: (recordId: string, stage: TStage) => void
  onStageFilterChange?: (stages: TStage[]) => void
  onTagFilterChange?: (tagIds: string[]) => void
  onTagsChange?: (recordId: string, tagIds: string[]) => void
  onViewChange?: (view: TView) => void
  onVisibleColumnsChange?: (columns: TColumn[]) => void
  ownerFilter?: string | null
  owners?: LegalPerson[]
  ownersLoading?: boolean
  page?: number
  pageCount?: number
  pageSize?: number
  recordActions?: (record: TRecord) => readonly LegalRecordAction[]
  records: TRecord[]
  savedViewId?: string | null
  savedViewModified?: boolean
  savedViews?: LegalSavedView[]
  savedViewsLoading?: boolean
  savedViewsPending?: boolean
  selectedIds?: string[]
  selectionActions?: (
    records: readonly TRecord[],
  ) => readonly LegalRecordAction[]
  selectionNotice?: (records: readonly TRecord[]) => string | undefined
  sort?: TSort | null
  stageFilter?: TStage[]
  tagFilter?: string[]
  tags?: LegalOption[]
  tagsLoading?: boolean
  total?: number
  view?: TView
  views?: readonly TView[]
  visibleColumns?: readonly TColumn[]
}

export interface LegalMatterExtraProps {
  archivedFilter?: LegalArchived | null
  onArchivedFilterChange?: (archived: LegalArchived | null) => void
  onPoleFilterChange?: (pole: LegalPole | null) => void
  onSituationFilterChange?: (situation: LegalSituation | null) => void
  onBulkUnarchive?: (recordIds: string[]) => void
  phases?: LegalPhase[]
  phasesLoading?: boolean
  poleFilter?: LegalPole | null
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
