import {
  Finance,
  type FinanceChargeStatus,
  type FinanceClientBalance,
  type FinanceClientMoneyColumnId,
  type FinanceClientMoneySort,
  type FinanceClientMoneyView,
  type FinanceContext,
  type FinanceEntry,
  type FinanceEntryColumnId,
  type FinanceEntryKind,
  type FinanceEntrySort,
  type FinanceEntryType,
  type FinanceEntryView,
  type FinanceFeeType,
  type FinanceGroupBy,
  type FinancePayment,
  type FinancePaymentColumnId,
  type FinancePaymentMethod,
  type FinancePaymentSort,
  type FinancePaymentStatus,
  type FinancePaymentView,
  type FinancePreference,
  type FinanceReceivable,
  type FinanceReceivableColumnId,
  type FinanceReceivableSort,
  type FinanceReceivableView,
  type FinanceSituation,
  type FinanceStatementColumnId,
  type FinanceStatementLine,
  type FinanceStatementView,
  financeDefaultVisibleColumns,
  financeKindDirection,
} from '@tc96/ui/blocks/data/finance'
import { useEffect, useState } from 'react'
import type { FinanceControls } from './finance-controls.ts'
import {
  type FinanceSavedViewCallbacks,
  useLocalSavedViews,
} from './finance-saved-views.ts'
import {
  entryCountsOf,
  entryInView,
  type FinanceDataset,
} from './fixtures/dataset.ts'
import { lawtechDataset } from './fixtures/lawtech.ts'

export interface ComposedFinanceCallbacks extends FinanceSavedViewCallbacks {
  onAccountChange?: (entryId: string, accountId: string | null) => void
  onAccountFilterChange?: (accountId: string | null) => void
  onAmountChange?: (entryId: string, amountCents: number) => void
  onBulkDelete?: (entryIds: string[]) => void
  onBulkFlag?: (paymentIds: string[]) => void
  onBulkOwnerChange?: (entryIds: string[], ownerId: string) => void
  onBulkRefund?: (paymentIds: string[]) => void
  onBulkSettle?: (entryIds: string[], accountId: string) => void
  onCategoryChange?: (entryId: string, categoryId: string | null) => void
  onContact?: (receivableId: string) => void
  onCreate?: () => void
  onDueChange?: (entryId: string, dueOn: string) => void
  onExport?: () => void
  onExportSelected?: (recordIds: string[]) => void
  onFeeTypeFilterChange?: (feeType: FinanceFeeType | null) => void
  onGroupByChange?: (groupBy: FinanceGroupBy | null) => void
  onIssueCharge?: (receivableId: string) => void
  onKindFilterChange?: (kind: FinanceEntryKind | null) => void
  onMarkCollected?: (receivableIds: string[]) => void
  onMethodFilterChange?: (method: FinancePaymentMethod | null) => void
  onOpen?: (recordId: string) => void
  onOwnerChange?: (entryId: string, ownerId: string) => void
  onPageChange?: (page: number) => void
  onPeriodChange?: (periodId: string | null) => void
  onReissueCharge?: (receivableId: string) => void
  onRetry?: () => void
  onSavePreference?: (preference: FinancePreference) => void
  onSortChange?: (sort: string | null) => void
  onStageChange?: (recordId: string, stage: string) => void
  onTypeFilterChange?: (type: FinanceEntryType | null) => void
  onViewChange?: (view: string) => void
  onVisibleColumnsChange?: (columns: string[]) => void
}

export interface ComposedFinanceProps
  extends FinanceControls,
    ComposedFinanceCallbacks {
  dataset?: FinanceDataset
  initialView?: string
  visibleColumns?: readonly string[]
}

interface LocalRecord {
  id: string
  title: string
}

interface CollectionOptions<
  TRecord extends LocalRecord,
  TColumn extends string,
  TView extends string,
  TSort extends string,
> {
  compare?: (sort: TSort) => (a: TRecord, b: TRecord) => number
  counts?: Partial<Record<TView, number>>
  creatable?: boolean
  defaultColumns: readonly TColumn[]
  extraFiltered?: boolean
  getOwnerId?: (record: TRecord) => string | null
  getStageId?: (record: TRecord) => string | null
  inView?: (record: TRecord, view: TView) => boolean
  items: readonly TRecord[]
  matches?: (record: TRecord) => boolean
  props: ComposedFinanceProps
  savedViews?: boolean
  selectable?: boolean
}

const noop = () => undefined

const datasetOf = (props: Readonly<ComposedFinanceProps>) =>
  props.dataset ?? lawtechDataset
const composedPageSize = 10

function useFinanceCollection<
  TRecord extends LocalRecord,
  TColumn extends string,
  TView extends string,
  TSort extends string,
  TStage extends string,
>({
  compare,
  counts,
  creatable = false,
  defaultColumns,
  extraFiltered = false,
  getOwnerId,
  getStageId,
  inView,
  items,
  matches,
  props,
  savedViews = false,
  selectable = false,
}: CollectionOptions<TRecord, TColumn, TView, TSort>) {
  const {
    bulkActions,
    catalogsLoading,
    exportable,
    groupBy: groupByControl,
    headerActions,
    openable,
    paginated,
    savedViews: withSavedViews,
    state,
    viewCounts,
  } = props
  const [view, setView] = useState<TView>((props.initialView ?? 'all') as TView)
  const [sort, setSort] = useState<TSort | null>(null)
  const [stageFilter, setStageFilter] = useState<TStage[]>([])
  const [ownerFilter, setOwnerFilter] = useState<string | null>(null)
  const [selectedIds, setSelectedIds] = useState<string[]>([])
  const [page, setPage] = useState(1)
  const [groupBy, setGroupBy] = useState<FinanceGroupBy | null>(
    groupByControl === 'none' ? null : groupByControl,
  )
  const [visibleColumns, setVisibleColumns] = useState<readonly TColumn[]>(
    (props.visibleColumns as readonly TColumn[] | undefined) ?? defaultColumns,
  )
  const saved = useLocalSavedViews(
    savedViews ? datasetOf(props).entrySavedViews : [],
    {
      apply: (config) => {
        setView(config.view as TView)
        setOwnerFilter(config.ownerFilter)
        setStageFilter(config.stageFilter as TStage[])
        setPage(1)
      },
      config: { ownerFilter, stageFilter, view: view as FinanceEntryView },
    },
    props,
  )

  useEffect(
    () => setGroupBy(groupByControl === 'none' ? null : groupByControl),
    [groupByControl],
  )

  const firstPage = () => setPage(1)
  const filtered = Boolean(stageFilter.length || ownerFilter || extraFiltered)
  const selected = items.filter(
    (item) =>
      (!inView || inView(item, view)) &&
      (stageFilter.length === 0 ||
        stageFilter.includes((getStageId?.(item) ?? '') as TStage)) &&
      (!ownerFilter || getOwnerId?.(item) === ownerFilter) &&
      (!matches || matches(item)),
  )
  const matching = [...(state === 'empty' ? [] : selected)]
  if (sort && compare) matching.sort(compare(sort))
  const paged = paginated
  const visible = paged
    ? matching.slice((page - 1) * composedPageSize, page * composedPageSize)
    : matching

  return {
    collection: {
      ...(savedViews && withSavedViews ? saved.props : {}),
      counts: viewCounts ? counts : undefined,
      error: state === 'error',
      filtered,
      groupBy,
      onCreate:
        creatable && headerActions ? (props.onCreate ?? noop) : undefined,
      onExport: exportable ? (props.onExport ?? noop) : undefined,
      onGroupByChange: (next: FinanceGroupBy | null) => {
        setGroupBy(next)
        props.onGroupByChange?.(next)
      },
      onOpen: openable ? (props.onOpen ?? noop) : undefined,
      onOwnerFilterChange: (next: string | null) => {
        setOwnerFilter(next)
        firstPage()
      },
      onPageChange: (next: number) => {
        setPage(next)
        props.onPageChange?.(next)
      },
      onRetry: props.onRetry ?? noop,
      onSavePreference:
        savedViews && withSavedViews
          ? (preference: FinancePreference<FinanceContext, TColumn, TSort>) =>
              props.onSavePreference?.(preference)
          : undefined,
      onSelectedIdsChange:
        selectable && bulkActions ? setSelectedIds : undefined,
      onSortChange: (next: TSort | null) => {
        setSort(next)
        props.onSortChange?.(next)
      },
      onStageFilterChange: (next: TStage[]) => {
        setStageFilter(next)
        firstPage()
      },
      onViewChange: (next: TView) => {
        setView(next)
        firstPage()
        saved.clear()
        props.onViewChange?.(next)
      },
      onVisibleColumnsChange: (next: TColumn[]) => {
        setVisibleColumns(next)
        props.onVisibleColumnsChange?.(next)
      },
      ownerFilter,
      owners: datasetOf(props).owners,
      ownersLoading: catalogsLoading,
      page: paged ? page : undefined,
      pageCount: paged
        ? Math.max(1, Math.ceil(matching.length / composedPageSize))
        : undefined,
      pageSize: paged ? composedPageSize : undefined,
      pending: state === 'pending',
      records: visible,
      selectedIds: selectable && bulkActions ? selectedIds : undefined,
      sort,
      stageFilter,
      total: paged ? matching.length : undefined,
      view,
      visibleColumns,
    },
    firstPage,
  }
}

const sortByText = (a: string, b: string) => a.localeCompare(b, 'pt-BR')

const entryTypeOf = (kind: FinanceEntryKind): FinanceEntryType => {
  const direction = financeKindDirection[kind]
  if (direction === 'none') return 'transfer'
  return direction === 'in' ? 'income' : 'expense'
}

const entryComparators = (
  clients: readonly { id: string; label: string }[],
): Record<FinanceEntrySort, (a: FinanceEntry, b: FinanceEntry) => number> => ({
  amount: (a, b) => b.amountCents - a.amountCents,
  client: (a, b) =>
    sortByText(
      clients.find((client) => client.id === a.clientId)?.label ?? '',
      clients.find((client) => client.id === b.clientId)?.label ?? '',
    ),
  due: (a, b) => a.dueOn.localeCompare(b.dueOn),
  updated: (a, b) => (b.updatedAt ?? '').localeCompare(a.updatedAt ?? ''),
})

function ComposedEntries(props: Readonly<ComposedFinanceProps>) {
  const { editable } = props
  const { accounts, cases, categories, clients, entries, legal } =
    datasetOf(props)
  const [items, setItems] = useState<FinanceEntry[]>([...entries])
  const [typeFilter, setTypeFilter] = useState<FinanceEntryType | null>(null)
  const [kindFilter, setKindFilter] = useState<FinanceEntryKind | null>(null)
  const [feeTypeFilter, setFeeTypeFilter] = useState<FinanceFeeType | null>(
    null,
  )
  const [accountFilter, setAccountFilter] = useState<string | null>(null)
  const { collection, firstPage } = useFinanceCollection<
    FinanceEntry,
    FinanceEntryColumnId,
    FinanceEntryView,
    FinanceEntrySort,
    FinanceSituation
  >({
    compare: (sort) => entryComparators(clients)[sort],
    counts: entryCountsOf(entries),
    creatable: true,
    defaultColumns: legal
      ? financeDefaultVisibleColumns.entries
      : financeDefaultVisibleColumns.entries.filter((id) => id !== 'case'),
    extraFiltered: Boolean(
      typeFilter || kindFilter || feeTypeFilter || accountFilter,
    ),
    getOwnerId: (item) => item.ownerId,
    getStageId: (item) => item.situation,
    inView: entryInView,
    items,
    matches: (item) =>
      (!typeFilter || entryTypeOf(item.kind) === typeFilter) &&
      (!kindFilter || item.kind === kindFilter) &&
      (!feeTypeFilter || item.feeType === feeTypeFilter) &&
      (!accountFilter ||
        item.accountId === accountFilter ||
        item.counterpartAccountId === accountFilter),
    props,
    savedViews: true,
    selectable: true,
  })
  const update = (ids: readonly string[], change: Partial<FinanceEntry>) =>
    setItems((current) =>
      current.map((item) =>
        ids.includes(item.id) ? { ...item, ...change } : item,
      ),
    )
  const { bulkActions } = props

  return (
    <Finance
      {...collection}
      accountFilter={accountFilter}
      accounts={accounts}
      accountsLoading={props.catalogsLoading}
      cases={legal ? cases : undefined}
      categories={categories}
      clients={clients}
      context="entries"
      feeTypeFilter={feeTypeFilter}
      kindFilter={kindFilter}
      onAccountChange={
        editable
          ? (id, accountId) => {
              update([id], { accountId })
              props.onAccountChange?.(id, accountId)
            }
          : undefined
      }
      onAccountFilterChange={(next) => {
        setAccountFilter(next)
        firstPage()
        props.onAccountFilterChange?.(next)
      }}
      onAmountChange={
        editable
          ? (id, amountCents) => {
              update([id], { amountCents })
              props.onAmountChange?.(id, amountCents)
            }
          : undefined
      }
      onBulkDelete={
        bulkActions
          ? (ids) => {
              setItems((current) =>
                current.filter((item) => !ids.includes(item.id)),
              )
              props.onBulkDelete?.(ids)
            }
          : undefined
      }
      onBulkOwnerChange={
        bulkActions
          ? (ids, ownerId) => {
              update(ids, { ownerId })
              props.onBulkOwnerChange?.(ids, ownerId)
            }
          : undefined
      }
      onBulkSettle={
        bulkActions
          ? (ids, accountId) => {
              update(ids, { accountId, situation: 'settled' })
              props.onBulkSettle?.(ids, accountId)
            }
          : undefined
      }
      onCategoryChange={
        editable
          ? (id, categoryId) => {
              update([id], { categoryId })
              props.onCategoryChange?.(id, categoryId)
            }
          : undefined
      }
      onDueChange={
        editable
          ? (id, dueOn) => {
              update([id], { dueOn })
              props.onDueChange?.(id, dueOn)
            }
          : undefined
      }
      onExportSelected={bulkActions ? props.onExportSelected : undefined}
      onFeeTypeFilterChange={
        legal
          ? (next) => {
              setFeeTypeFilter(next)
              firstPage()
              props.onFeeTypeFilterChange?.(next)
            }
          : undefined
      }
      onKindFilterChange={(next) => {
        setKindFilter(next)
        firstPage()
        props.onKindFilterChange?.(next)
      }}
      onOwnerChange={
        editable
          ? (id, ownerId) => {
              update([id], { ownerId })
              props.onOwnerChange?.(id, ownerId)
            }
          : undefined
      }
      onStageChange={
        editable
          ? (id, situation) => {
              update([id], { situation })
              props.onStageChange?.(id, situation)
            }
          : undefined
      }
      onTypeFilterChange={(next) => {
        setTypeFilter(next)
        firstPage()
        props.onTypeFilterChange?.(next)
      }}
      typeFilter={typeFilter}
    />
  )
}

const receivableComparators = (
  receivables: readonly FinanceReceivable[],
): Record<
  FinanceReceivableSort,
  (a: FinanceReceivable, b: FinanceReceivable) => number
> => ({
  amount: (a, b) => b.amountCents - a.amountCents,
  due: (a, b) =>
    receivables.findIndex((item) => item.id === a.id) -
    receivables.findIndex((item) => item.id === b.id),
})

function ComposedReceivables(props: Readonly<ComposedFinanceProps>) {
  const { bulkActions, editable } = props
  const { receivables } = datasetOf(props)
  const [items, setItems] = useState<FinanceReceivable[]>([...receivables])
  const { collection } = useFinanceCollection<
    FinanceReceivable,
    FinanceReceivableColumnId,
    FinanceReceivableView,
    FinanceReceivableSort,
    FinanceChargeStatus
  >({
    compare: (sort) => receivableComparators(receivables)[sort],
    counts: { all: receivables.length },
    creatable: true,
    defaultColumns: financeDefaultVisibleColumns.receivables,
    getStageId: (item) => item.charge,
    items,
    props,
    selectable: true,
  })

  return (
    <Finance
      {...collection}
      context="receivables"
      onExportSelected={bulkActions ? props.onExportSelected : undefined}
      onContact={editable ? (id) => props.onContact?.(id) : undefined}
      onIssueCharge={editable ? (id) => props.onIssueCharge?.(id) : undefined}
      onMarkCollected={
        bulkActions || editable
          ? (ids) => {
              setItems((current) =>
                current.filter((item) => !ids.includes(item.id)),
              )
              props.onMarkCollected?.(ids)
            }
          : undefined
      }
      onReissueCharge={
        editable ? (id) => props.onReissueCharge?.(id) : undefined
      }
      onStageChange={
        editable
          ? (id, charge) => {
              setItems((current) =>
                current.map((item) =>
                  item.id === id ? { ...item, charge } : item,
                ),
              )
              props.onStageChange?.(id, charge)
            }
          : undefined
      }
    />
  )
}

const statementDefaultAccount = 'itau'

function ComposedStatement(props: Readonly<ComposedFinanceProps>) {
  const { accounts, periods, statementLines } = datasetOf(props)
  const [account, setAccount] = useState<string | null>(statementDefaultAccount)
  const [period, setPeriod] = useState<string | null>(null)
  const { collection, firstPage } = useFinanceCollection<
    FinanceStatementLine,
    FinanceStatementColumnId,
    FinanceStatementView,
    never,
    never
  >({
    counts: { all: statementLines.length },
    defaultColumns: financeDefaultVisibleColumns.statement,
    items: statementLines,
    props,
  })

  return (
    <Finance
      {...collection}
      accountFilter={account}
      accounts={accounts}
      accountsLoading={props.catalogsLoading}
      context="statement"
      onAccountFilterChange={(next) => {
        setAccount(next)
        firstPage()
        props.onAccountFilterChange?.(next)
      }}
      onPeriodChange={(next) => {
        setPeriod(next)
        firstPage()
        props.onPeriodChange?.(next)
      }}
      period={period}
      periods={periods}
    />
  )
}

const clientMoneyComparators: Record<
  FinanceClientMoneySort,
  (a: FinanceClientBalance, b: FinanceClientBalance) => number
> = {
  balance: (a, b) => b.balanceCents - a.balanceCents,
  title: (a, b) => sortByText(a.title, b.title),
}

function ComposedClientMoney(props: Readonly<ComposedFinanceProps>) {
  const { clientBalances } = datasetOf(props)
  const { collection } = useFinanceCollection<
    FinanceClientBalance,
    FinanceClientMoneyColumnId,
    FinanceClientMoneyView,
    FinanceClientMoneySort,
    never
  >({
    compare: (sort) => clientMoneyComparators[sort],
    counts: { all: clientBalances.length },
    defaultColumns: financeDefaultVisibleColumns.clientMoney,
    items: clientBalances,
    props,
  })

  return <Finance {...collection} context="clientMoney" />
}

const paymentComparators: Record<
  FinancePaymentSort,
  (a: FinancePayment, b: FinancePayment) => number
> = {
  amount: (a, b) => b.amountCents - a.amountCents,
  client: (a, b) => sortByText(a.client, b.client),
  date: (a, b) => b.occurredAt.localeCompare(a.occurredAt),
}

function ComposedPayments(props: Readonly<ComposedFinanceProps>) {
  const { payments } = datasetOf(props)
  const { bulkActions, editable } = props
  const [items, setItems] = useState<FinancePayment[]>([...payments])
  const [methodFilter, setMethodFilter] = useState<FinancePaymentMethod | null>(
    null,
  )
  const { collection, firstPage } = useFinanceCollection<
    FinancePayment,
    FinancePaymentColumnId,
    FinancePaymentView,
    FinancePaymentSort,
    FinancePaymentStatus
  >({
    compare: (sort) => paymentComparators[sort],
    counts: { all: payments.length },
    defaultColumns: financeDefaultVisibleColumns.payments,
    getStageId: (item) => item.status,
    items,
    matches: (item) => !methodFilter || item.method === methodFilter,
    props,
    selectable: true,
  })

  return (
    <Finance
      {...collection}
      context="payments"
      methodFilter={methodFilter}
      onBulkFlag={bulkActions ? props.onBulkFlag : undefined}
      onBulkRefund={
        bulkActions
          ? (ids) => {
              setItems((current) =>
                current.map((item) =>
                  ids.includes(item.id)
                    ? { ...item, status: 'refunded' }
                    : item,
                ),
              )
              props.onBulkRefund?.(ids)
            }
          : undefined
      }
      onExportSelected={bulkActions ? props.onExportSelected : undefined}
      onMethodFilterChange={(next) => {
        setMethodFilter(next)
        firstPage()
        props.onMethodFilterChange?.(next)
      }}
      onStageChange={
        editable
          ? (id, status) => {
              setItems((current) =>
                current.map((item) =>
                  item.id === id ? { ...item, status } : item,
                ),
              )
              props.onStageChange?.(id, status)
            }
          : undefined
      }
    />
  )
}

const composed = {
  clientMoney: ComposedClientMoney,
  entries: ComposedEntries,
  payments: ComposedPayments,
  receivables: ComposedReceivables,
  statement: ComposedStatement,
} as const

export function ComposedFinance(props: Readonly<ComposedFinanceProps>) {
  const Composed = composed[props.context]
  return (
    <Composed
      key={`${props.context}-${props.dataset === undefined}`}
      {...props}
    />
  )
}
