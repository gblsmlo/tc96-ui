import {
  Legal,
  type LegalClient,
  type LegalClientColumnId,
  type LegalClientSort,
  type LegalClientStatus,
  type LegalClientView,
  type LegalContract,
  type LegalContractColumnId,
  type LegalContractSort,
  type LegalContractStatus,
  type LegalContractView,
  type LegalDeadline,
  type LegalDeadlineColumnId,
  type LegalDeadlineSort,
  type LegalDeadlineStatus,
  type LegalDeadlineView,
  type LegalFee,
  type LegalFeeColumnId,
  type LegalFeeSort,
  type LegalFeeStatus,
  type LegalFeeView,
  type LegalGroupBy,
  type LegalMatter,
  type LegalMatterColumnId,
  type LegalMatterSort,
  type LegalMatterView,
  type LegalMode,
  type LegalMonitoring,
  type LegalMonitoringColumnId,
  type LegalMonitoringSort,
  type LegalMonitoringState,
  type LegalMonitoringView,
  type LegalPreference,
  type LegalPublication,
  type LegalPublicationColumnId,
  type LegalPublicationSort,
  type LegalPublicationView,
  legalDefaultVisibleColumns,
} from '@tc96/ui/blocks/data/legal'
import { useEffect, useState } from 'react'
import {
  clients,
  contracts,
  deadlineCounts,
  deadlines,
  fees,
  firmClients,
  matterCounts,
  matterSavedViews,
  matters,
  monitoringCounts,
  monitorings,
  owners,
  phases,
  publications,
  tags,
} from './fixtures/legal.ts'
import type { LegalControls } from './legal-controls.ts'
import {
  type LegalSavedViewCallbacks,
  useLocalSavedViews,
} from './legal-saved-views.ts'

export interface ComposedLegalCallbacks
  extends Omit<LegalSavedViewCallbacks, 'onSavePreference'> {
  onBulkArchive?: (recordIds: string[]) => void
  onBulkOwnerChange?: (recordIds: string[], ownerId: string) => void
  onBulkStageChange?: (recordIds: string[], stage: string) => void
  onCreate?: () => void
  onGroupByChange?: (groupBy: LegalGroupBy | null) => void
  onModeChange?: (mode: LegalMode) => void
  onOpen?: (recordId: string) => void
  onOwnerChange?: (recordId: string, ownerId: string) => void
  onSavePreference?: (preference: LegalPreference) => void
  onStageChange?: (recordId: string, stage: string) => void
  onVisibleColumnsChange?: (columns: string[]) => void
}

export interface ComposedLegalProps
  extends LegalControls,
    ComposedLegalCallbacks {}

interface LocalRecord {
  archived?: boolean
  clients?: string[]
  id: string
  kind?: string | null
  lawsuitTitle?: string | null
  ownerId?: string | null
  phaseId?: string
  state?: string
  status?: string
  unreadMovements?: number
  tagIds?: string[]
  title: string
}

type StageKey = 'phaseId' | 'state' | 'status'

const noop = () => undefined
const composedPageSize = 5

const kindViews = ['company', 'lawsuit', 'matter', 'person']

const inView = (item: LocalRecord, view: string) => {
  if (view === 'all') return true
  if (view === 'linked') return Boolean(item.lawsuitTitle)
  if (view === 'unlinked') return !item.lawsuitTitle
  if (view === 'unassigned') return !item.ownerId
  if (view === 'overdue') return item.status === 'missed'
  if (view === 'failed') return item.state === 'failed'
  if (view === 'unread') return Boolean(item.unreadMovements)
  if (view === 'proposed') return item.status === 'proposed'
  if (view === 'awaiting-closure') return item.status === 'filed'
  if (kindViews.includes(view)) return item.kind === view
  return true
}

function useLocalCollection<
  TRecord extends LocalRecord,
  TColumn extends string,
  TView extends string,
  TSort extends string,
  TStage extends string,
>(
  initial: readonly TRecord[],
  defaultColumns: readonly TColumn[],
  stageKey: StageKey | null,
  props: ComposedLegalProps,
  counts?: Partial<Record<TView, number>>,
  savedViews: typeof matterSavedViews = [],
) {
  const {
    bulkActions,
    catalogsLoading,
    editable,
    state,
    groupBy: groupByControl,
    headerActions,
    mode: modeControl,
    openable,
    paginated,
    savedViews: withSavedViews,
    viewCounts,
  } = props
  const [items, setItems] = useState<TRecord[]>([...initial])
  const [mode, setMode] = useState<LegalMode>(modeControl)
  const [view, setView] = useState<TView>('all' as TView)
  const [sort, setSort] = useState<TSort | null>(null)
  const [stageFilter, setStageFilter] = useState<TStage[]>([])
  const [ownerFilter, setOwnerFilter] = useState<string | null>(null)
  const [clientFilter, setClientFilter] = useState<string | null>(null)
  const [selectedIds, setSelectedIds] = useState<string[]>([])
  const [page, setPage] = useState(1)
  const [groupBy, setGroupBy] = useState<LegalGroupBy | null>(
    groupByControl === 'none' ? null : groupByControl,
  )
  const [visibleColumns, setVisibleColumns] =
    useState<readonly TColumn[]>(defaultColumns)
  const views = useLocalSavedViews(
    savedViews,
    {
      apply: (config) => {
        setView(config.view as TView)
        setOwnerFilter(config.ownerFilter)
        setStageFilter(config.stageFilter as TStage[])
        setPage(1)
      },
      config: {
        ownerFilter,
        stageFilter,
        view: view as 'all',
      },
    },
    { ...props, onSavePreference: undefined },
  )

  useEffect(() => setMode(modeControl), [modeControl])
  useEffect(
    () => setGroupBy(groupByControl === 'none' ? null : groupByControl),
    [groupByControl],
  )

  const update = (ids: readonly string[], change: Partial<TRecord>) =>
    setItems((current) =>
      current.map((item) =>
        ids.includes(item.id) ? { ...item, ...change } : item,
      ),
    )
  const stageChange = (stage: string) =>
    (stageKey ? { [stageKey]: stage } : {}) as Partial<TRecord>
  const firstPage = () => setPage(1)
  const clientName = clients.find((item) => item.id === clientFilter)?.label
  const matching =
    state === 'empty'
      ? []
      : items.filter(
          (item) =>
            inView(item, view) &&
            (stageFilter.length === 0 ||
              (stageKey !== null &&
                stageFilter.includes(item[stageKey] as TStage))) &&
            (!ownerFilter || item.ownerId === ownerFilter) &&
            (!clientName || (item.clients ?? []).includes(clientName)),
        )
  const paged = paginated && mode === 'table'
  const visible = paged
    ? matching.slice((page - 1) * composedPageSize, page * composedPageSize)
    : matching

  return {
    ...(withSavedViews ? views.props : {}),
    clientFilter,
    clients,
    clientsLoading: catalogsLoading,
    counts: viewCounts ? counts : undefined,
    error: state === 'error',
    filtered: Boolean(stageFilter.length || ownerFilter || clientFilter),
    groupBy,
    mode,
    onBulkArchive: bulkActions
      ? (ids: string[]) => {
          update(ids, { archived: true } as Partial<TRecord>)
          props.onBulkArchive?.(ids)
        }
      : undefined,
    onBulkOwnerChange: bulkActions
      ? (ids: string[], ownerId: string) => {
          update(ids, { ownerId } as Partial<TRecord>)
          props.onBulkOwnerChange?.(ids, ownerId)
        }
      : undefined,
    onBulkStageChange: bulkActions
      ? (ids: string[], stage: TStage) => {
          update(ids, stageChange(stage))
          props.onBulkStageChange?.(ids, stage)
        }
      : undefined,
    onClientFilterChange: (next: string | null) => {
      setClientFilter(next)
      firstPage()
    },
    onCreate: headerActions ? (props.onCreate ?? noop) : undefined,
    onGroupByChange: (next: LegalGroupBy | null) => {
      setGroupBy(next)
      props.onGroupByChange?.(next)
    },
    onModeChange: (next: LegalMode) => {
      setMode(next)
      props.onModeChange?.(next)
    },
    onOpen: openable ? (props.onOpen ?? noop) : undefined,
    onOwnerChange: editable
      ? (id: string, ownerId: string) => {
          update([id], { ownerId } as Partial<TRecord>)
          props.onOwnerChange?.(id, ownerId)
        }
      : undefined,
    onOwnerFilterChange: (next: string | null) => {
      setOwnerFilter(next)
      firstPage()
    },
    onPageChange: setPage,
    onSavePreference: withSavedViews
      ? (preference: LegalPreference) => props.onSavePreference?.(preference)
      : undefined,
    onSelectedIdsChange: bulkActions ? setSelectedIds : undefined,
    onSortChange: setSort,
    onStageChange: editable
      ? (id: string, stage: TStage) => {
          update([id], stageChange(stage))
          props.onStageChange?.(id, stage)
        }
      : undefined,
    onStageFilterChange: (next: TStage[]) => {
      setStageFilter(next)
      firstPage()
    },
    onTagsChange: editable
      ? (id: string, tagIds: string[]) =>
          update([id], { tagIds } as Partial<TRecord>)
      : undefined,
    onBulkUnarchive: bulkActions
      ? (ids: string[]) => update(ids, { archived: false } as Partial<TRecord>)
      : undefined,
    onViewChange: (next: TView) => {
      setView(next)
      firstPage()
      views.clear()
    },
    onVisibleColumnsChange: (next: TColumn[]) => {
      setVisibleColumns(next)
      props.onVisibleColumnsChange?.(next)
    },
    ownerFilter,
    owners,
    ownersLoading: catalogsLoading,
    page: paged ? page : undefined,
    pageCount: paged
      ? Math.max(1, Math.ceil(matching.length / composedPageSize))
      : undefined,
    onRetry: noop,
    pageSize: paged ? composedPageSize : undefined,
    pending: state === 'pending',
    records: visible,
    selectedIds: bulkActions ? selectedIds : undefined,
    sort,
    stageFilter,
    total: paged ? matching.length : undefined,
    view,
    visibleColumns,
  }
}

function ComposedMatters(props: Readonly<ComposedLegalProps>) {
  const collection = useLocalCollection<
    LegalMatter,
    LegalMatterColumnId,
    LegalMatterView,
    LegalMatterSort,
    string
  >(
    matters,
    legalDefaultVisibleColumns.matters,
    'phaseId',
    props,
    matterCounts,
    matterSavedViews,
  )
  return (
    <Legal
      {...collection}
      context="matters"
      phases={phases}
      phasesLoading={props.catalogsLoading}
      tags={tags}
      tagsLoading={props.catalogsLoading}
    />
  )
}

function ComposedDeadlines(props: Readonly<ComposedLegalProps>) {
  const collection = useLocalCollection<
    LegalDeadline,
    LegalDeadlineColumnId,
    LegalDeadlineView,
    LegalDeadlineSort,
    LegalDeadlineStatus
  >(
    deadlines,
    legalDefaultVisibleColumns.deadlines,
    'status',
    props,
    deadlineCounts,
  )
  return <Legal {...collection} context="deadlines" />
}

function ComposedPublications(props: Readonly<ComposedLegalProps>) {
  const collection = useLocalCollection<
    LegalPublication,
    LegalPublicationColumnId,
    LegalPublicationView,
    LegalPublicationSort,
    never
  >(publications, legalDefaultVisibleColumns.publications, null, props)
  return <Legal {...collection} context="publications" owners={[]} />
}

function ComposedMonitoring(props: Readonly<ComposedLegalProps>) {
  const collection = useLocalCollection<
    LegalMonitoring,
    LegalMonitoringColumnId,
    LegalMonitoringView,
    LegalMonitoringSort,
    LegalMonitoringState
  >(
    monitorings,
    legalDefaultVisibleColumns.monitoring,
    'state',
    props,
    monitoringCounts,
  )
  return <Legal {...collection} context="monitoring" />
}

function ComposedContracts(props: Readonly<ComposedLegalProps>) {
  const collection = useLocalCollection<
    LegalContract,
    LegalContractColumnId,
    LegalContractView,
    LegalContractSort,
    LegalContractStatus
  >(contracts, legalDefaultVisibleColumns.contracts, 'status', props)
  return <Legal {...collection} context="contracts" />
}

function ComposedFees(props: Readonly<ComposedLegalProps>) {
  const collection = useLocalCollection<
    LegalFee,
    LegalFeeColumnId,
    LegalFeeView,
    LegalFeeSort,
    LegalFeeStatus
  >(fees, legalDefaultVisibleColumns.fees, 'status', props)
  return <Legal {...collection} context="fees" />
}

function ComposedClients(props: Readonly<ComposedLegalProps>) {
  const collection = useLocalCollection<
    LegalClient,
    LegalClientColumnId,
    LegalClientView,
    LegalClientSort,
    LegalClientStatus
  >(firmClients, legalDefaultVisibleColumns.clients, 'status', props)
  return <Legal {...collection} clients={[]} context="clients" />
}

const composed = {
  clients: ComposedClients,
  contracts: ComposedContracts,
  deadlines: ComposedDeadlines,
  fees: ComposedFees,
  matters: ComposedMatters,
  monitoring: ComposedMonitoring,
  publications: ComposedPublications,
} as const

export function ComposedLegal(props: Readonly<ComposedLegalProps>) {
  const Composed = composed[props.context]
  return <Composed key={props.context} {...props} />
}
