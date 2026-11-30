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
} from '../../shared/collection/types'

export type Legal1Context =
  | 'clients'
  | 'contracts'
  | 'deadlines'
  | 'fees'
  | 'matters'
  | 'monitoring'
  | 'publications'

export type Legal1Mode = 'kanban' | 'table'

export type Legal1GroupBy = 'kind' | 'owner' | 'stage'

export type Legal1Tone = 'danger' | 'neutral' | 'warning'

export type Legal1Person = DataCollectionPerson

export type Legal1SavedView = DataCollectionSavedView

export interface Legal1Option {
  id: string
  label: string
}

export interface Legal1ToneText {
  label: string
  tone: Legal1Tone
}

export interface Legal1RecordBase {
  id: string
  readOnly?: boolean
  title: string
}

export type Legal1MatterKind = 'lawsuit' | 'matter'

export type Legal1Area = 'civil' | 'consumer' | 'corporate' | 'labor' | 'tax'

export type Legal1Pole = 'defendant' | 'plaintiff' | 'third_party'

export type Legal1Situation = 'active' | 'all' | 'closed'

export type Legal1Archived = 'exclude' | 'include' | 'only'

export interface Legal1Phase extends Legal1Option {
  group?: string
  kind?: Legal1MatterKind
}

export interface Legal1Matter extends Legal1RecordBase {
  archived: boolean
  area: Legal1Area | null
  clients: string[]
  court: string | null
  instance: string | null
  kind: Legal1MatterKind
  nextDeadline: Legal1ToneText | null
  number: string | null
  ownerId: string | null
  phaseId: string
  pole: Legal1Pole | null
  tagIds: string[]
}

export type Legal1MatterColumnId =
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

export type Legal1MatterView = 'all' | 'lawsuit' | 'matter'

export type Legal1MatterSort = 'owner' | 'phase' | 'title'

export type Legal1DeadlineStatus =
  | 'cancelled'
  | 'done'
  | 'drafting'
  | 'filed'
  | 'missed'
  | 'no_action'
  | 'open'
  | 'proposed'

export interface Legal1Deadline extends Legal1RecordBase {
  clients: string[]
  daysLeft: Legal1ToneText | null
  fatalDate: string | null
  internalDate: string | null
  kind: string | null
  lawsuitTitle: string | null
  number: string | null
  ownerId: string | null
  status: Legal1DeadlineStatus
}

export type Legal1DeadlineColumnId =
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

export type Legal1DeadlineView =
  | 'all'
  | 'awaiting-closure'
  | 'mine'
  | 'overdue'
  | 'proposed'
  | 'today'
  | 'unassigned'
  | 'week'

export type Legal1DeadlineSort = 'fatalDate' | 'internalDate'

export type Legal1ContractType =
  | 'fees'
  | 'lease'
  | 'nda'
  | 'partnership'
  | 'services'

export type Legal1ContractStatus = 'draft' | 'expired' | 'review' | 'signed'

export interface Legal1Contract extends Legal1RecordBase {
  amountCents: number | null
  clients: string[]
  code: string | null
  counterparty: string | null
  endsOn: string | null
  ownerId: string | null
  status: Legal1ContractStatus
  type: Legal1ContractType | null
}

export type Legal1ContractColumnId =
  | 'amount'
  | 'clients'
  | 'code'
  | 'counterparty'
  | 'endsOn'
  | 'owner'
  | 'status'
  | 'title'
  | 'type'

export type Legal1ContractView = 'all'

export type Legal1ContractSort = 'amount' | 'endsOn' | 'title'

export type Legal1ClientKind = 'company' | 'person'

export type Legal1ClientStatus =
  | 'active'
  | 'defaulting'
  | 'inactive'
  | 'prospect'

export interface Legal1Contact {
  email: string
  name: string
}

export interface Legal1Client extends Legal1RecordBase {
  activeCases: number
  clientSince: string | null
  contact: Legal1Contact | null
  contracts: number
  kind: Legal1ClientKind
  ownerId: string | null
  status: Legal1ClientStatus
}

export type Legal1ClientColumnId =
  | 'cases'
  | 'contact'
  | 'contracts'
  | 'kind'
  | 'owner'
  | 'since'
  | 'status'
  | 'title'

export type Legal1ClientView = 'all' | 'company' | 'person'

export type Legal1ClientSort = 'since' | 'title'

export interface Legal1Publication extends Legal1RecordBase {
  availableOn: string | null
  excerpt: string
  lawsuitTitle: string | null
  lawyers: string[]
  number: string | null
  tribunal: string
  wait: string | null
}

export type Legal1PublicationColumnId =
  | 'availableOn'
  | 'excerpt'
  | 'lawsuit'
  | 'lawyers'
  | 'number'
  | 'title'
  | 'tribunal'
  | 'wait'

export type Legal1PublicationView = 'all' | 'linked' | 'unlinked'

export type Legal1PublicationSort = 'newest' | 'oldest'

export type Legal1FeeStatus = 'active' | 'closed'

export type Legal1BillingModel =
  | 'contingency'
  | 'fixed'
  | 'hourly'
  | 'other'
  | 'subscription'

export interface Legal1Fee extends Legal1RecordBase {
  amountCents: number | null
  billingModel: Legal1BillingModel | null
  clients: string[]
  ownerId: string | null
  status: Legal1FeeStatus
}

export type Legal1FeeColumnId =
  | 'amount'
  | 'billingModel'
  | 'clients'
  | 'owner'
  | 'status'
  | 'title'

export type Legal1FeeView = 'all'

export type Legal1FeeSort = 'amount' | 'title' | 'updated'

export type Legal1MonitoringState = 'active' | 'failed' | 'off'

export interface Legal1Monitoring extends Legal1RecordBase {
  clients: string[]
  court: string | null
  lastCheckedAt: string | null
  lastError: string | null
  lastMovement: string | null
  number: string | null
  ownerId: string | null
  retryAt: string | null
  state: Legal1MonitoringState
  unreadMovements: number
}

export type Legal1MonitoringColumnId =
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

export type Legal1MonitoringView = 'all' | 'failed' | 'unread'

export type Legal1MonitoringSort = 'lastChecked' | 'title'

export interface Legal1ContextLabels<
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

export interface Legal1ContextLabelMap {
  clients: Legal1ContextLabels<
    Legal1ClientColumnId,
    Legal1ClientView,
    Legal1ClientSort
  >
  contracts: Legal1ContextLabels<
    Legal1ContractColumnId,
    Legal1ContractView,
    Legal1ContractSort
  >
  deadlines: Legal1ContextLabels<
    Legal1DeadlineColumnId,
    Legal1DeadlineView,
    Legal1DeadlineSort
  >
  fees: Legal1ContextLabels<Legal1FeeColumnId, Legal1FeeView, Legal1FeeSort>
  matters: Legal1ContextLabels<
    Legal1MatterColumnId,
    Legal1MatterView,
    Legal1MatterSort
  >
  monitoring: Legal1ContextLabels<
    Legal1MonitoringColumnId,
    Legal1MonitoringView,
    Legal1MonitoringSort
  >
  publications: Legal1ContextLabels<
    Legal1PublicationColumnId,
    Legal1PublicationView,
    Legal1PublicationSort
  >
}

export interface Legal1Labels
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
  archivedOptions: Record<Legal1Archived, string>
  areas: Record<Legal1Area, string>
  billingModels: Record<Legal1BillingModel, string>
  clearSelection: string
  client: string
  clientKinds: Record<Legal1ClientKind, string>
  clientStatuses: Record<Legal1ClientStatus, string>
  contexts: Legal1ContextLabelMap
  contractStatuses: Record<Legal1ContractStatus, string>
  contractTypes: Record<Legal1ContractType, string>
  copyNumber: string
  createMatterKinds: Record<Legal1MatterKind, string>
  createMatterName: string
  deadlineStatuses: Record<Legal1DeadlineStatus, string>
  defaultSort: string
  feeStatuses: Record<Legal1FeeStatus, string>
  filters: string
  group: string
  groupToggle: (group: string, collapsed: boolean) => string
  matterKindHints: Record<Legal1MatterKind, string>
  matterKinds: Record<Legal1MatterKind, string>
  modes: DataCollectionModeLabels
  monitoringStates: Record<Legal1MonitoringState, string>
  noGrouping: string
  noValue: string
  owner: string
  pageRange: (first: number, last: number, total: number) => string
  paginationButtons: CollectionPaginationButtonLabels
  pole: string
  poles: Record<Legal1Pole, string>
  savedViews: DataCollectionSavedViewLabels
  savePreference: string
  selectRecord: (title: string) => string
  selectedCount: (count: number) => string
  situation: string
  situations: Record<Legal1Situation, string>
  sort: string
  tagPicker: TagsPropertyLabels
  tags: string
  unarchive: string
  unassigned: string
  viewList: string
  visibleColumns: string
  visibleProperties: string
}

type Legal1LabelGroup =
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

type Legal1ContextLabelGroup =
  | 'columns'
  | 'empty'
  | 'noResult'
  | 'sorts'
  | 'views'

export type Legal1ContextLabelsOverride<TLabels> = Partial<
  Omit<TLabels, Legal1ContextLabelGroup>
> & {
  [TGroup in Legal1ContextLabelGroup & keyof TLabels]?: Partial<TLabels[TGroup]>
}

export type Legal1LabelsOverride = Partial<
  Omit<Legal1Labels, Legal1LabelGroup>
> & {
  [TGroup in Exclude<Legal1LabelGroup, 'contexts'>]?: Partial<
    Legal1Labels[TGroup]
  >
} & {
  contexts?: {
    [TContext in Legal1Context]?: Legal1ContextLabelsOverride<
      Legal1ContextLabelMap[TContext]
    >
  }
}

export interface Legal1Preference<
  TContext extends Legal1Context = Legal1Context,
  TColumn extends string = string,
  TSort extends string = string,
> {
  context: TContext
  groupBy: Legal1GroupBy | null
  mode: Legal1Mode
  sort: TSort | null
  visibleColumns: TColumn[]
}

export interface Legal1BaseProps<
  TContext extends Legal1Context,
  TRecord extends Legal1RecordBase,
  TColumn extends string,
  TView extends string,
  TSort extends string,
  TStage extends string,
> extends DataCollectionFormatProps,
    DataCollectionLoadProps {
  className?: string
  clientFilter?: string | null
  clients?: Legal1Option[]
  clientsLoading?: boolean
  collapsedGroupIds?: string[]
  context: TContext
  counts?: Partial<Record<TView, number>>
  currency?: string
  filtered?: boolean
  groupBy?: Legal1GroupBy | null
  labels?: Legal1LabelsOverride
  mode?: Legal1Mode
  modes?: readonly Legal1Mode[]
  onBulkArchive?: (recordIds: string[]) => void
  onBulkOwnerChange?: (recordIds: string[], ownerId: string) => void
  onBulkStageChange?: (recordIds: string[], stage: TStage) => void
  onBulkTagAdd?: (recordIds: string[], tagId: string) => void
  onClientFilterChange?: (clientId: string | null) => void
  onCollapsedGroupIdsChange?: (groupIds: string[]) => void
  onCreate?: () => void
  onGroupByChange?: (groupBy: Legal1GroupBy | null) => void
  onModeChange?: (mode: Legal1Mode) => void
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
    preference: Legal1Preference<TContext, TColumn, TSort>,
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
  owners?: Legal1Person[]
  ownersLoading?: boolean
  page?: number
  pageCount?: number
  pageSize?: number
  records: TRecord[]
  savedViewId?: string | null
  savedViewModified?: boolean
  savedViews?: Legal1SavedView[]
  savedViewsLoading?: boolean
  savedViewsPending?: boolean
  selectedIds?: string[]
  sort?: TSort | null
  stageFilter?: TStage[]
  tagFilter?: string[]
  tags?: Legal1Option[]
  tagsLoading?: boolean
  total?: number
  view?: TView
  visibleColumns?: readonly TColumn[]
}

export interface Legal1MatterExtraProps {
  archivedFilter?: Legal1Archived | null
  onArchivedFilterChange?: (archived: Legal1Archived | null) => void
  onPoleFilterChange?: (pole: Legal1Pole | null) => void
  onSituationFilterChange?: (situation: Legal1Situation | null) => void
  onBulkUnarchive?: (recordIds: string[]) => void
  phases?: Legal1Phase[]
  phasesLoading?: boolean
  poleFilter?: Legal1Pole | null
  situationFilter?: Legal1Situation | null
}

export interface Legal1MattersProps
  extends Omit<
      Legal1BaseProps<
        'matters',
        Legal1Matter,
        Legal1MatterColumnId,
        Legal1MatterView,
        Legal1MatterSort,
        string
      >,
      'onCreate'
    >,
    Legal1MatterExtraProps {
  onCreate?: (kind: Legal1MatterKind) => void
}

export type Legal1DeadlinesProps = Legal1BaseProps<
  'deadlines',
  Legal1Deadline,
  Legal1DeadlineColumnId,
  Legal1DeadlineView,
  Legal1DeadlineSort,
  Legal1DeadlineStatus
>

export type Legal1ContractsProps = Legal1BaseProps<
  'contracts',
  Legal1Contract,
  Legal1ContractColumnId,
  Legal1ContractView,
  Legal1ContractSort,
  Legal1ContractStatus
>

export type Legal1ClientsProps = Legal1BaseProps<
  'clients',
  Legal1Client,
  Legal1ClientColumnId,
  Legal1ClientView,
  Legal1ClientSort,
  Legal1ClientStatus
>

export type Legal1PublicationsProps = Legal1BaseProps<
  'publications',
  Legal1Publication,
  Legal1PublicationColumnId,
  Legal1PublicationView,
  Legal1PublicationSort,
  never
>

export type Legal1FeesProps = Legal1BaseProps<
  'fees',
  Legal1Fee,
  Legal1FeeColumnId,
  Legal1FeeView,
  Legal1FeeSort,
  Legal1FeeStatus
>

export type Legal1MonitoringProps = Legal1BaseProps<
  'monitoring',
  Legal1Monitoring,
  Legal1MonitoringColumnId,
  Legal1MonitoringView,
  Legal1MonitoringSort,
  Legal1MonitoringState
>

export type Legal1Props =
  | Legal1ClientsProps
  | Legal1ContractsProps
  | Legal1DeadlinesProps
  | Legal1FeesProps
  | Legal1MattersProps
  | Legal1MonitoringProps
  | Legal1PublicationsProps
