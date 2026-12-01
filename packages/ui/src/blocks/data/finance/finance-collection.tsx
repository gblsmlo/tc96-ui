'use client'

import { ActionBar } from '@tc96/ui/patterns/action-bar/components/action-bar'
import { CollectionPagination } from '@tc96/ui/patterns/collection-pagination/components/collection-pagination'
import type { DataTableColumnDef } from '@tc96/ui/patterns/data-table/data-table-features'
import { createDataTableSelectColumn } from '@tc96/ui/patterns/data-table/data-table-select-column'
import { useDataTable } from '@tc96/ui/patterns/data-table/use-data-table'
import { useMemo } from 'react'
import {
  DataCollection,
  type DataCollectionDefinition,
} from '../shared/collection/data-collection'
import { DataCollectionFrame } from '../shared/collection/data-collection-frame'
import { dataCollectionLoadState } from '../shared/collection/data-collection-load-state'
import { DataCollectionViewSwitcher } from '../shared/collection/data-collection-view-switcher'
import {
  useControllable,
  useStableHandler,
} from '../shared/collection/use-controllable'
import type {
  FinanceDefinition,
  FinanceField,
  FinanceFieldContext,
  FinanceFilterState,
  FinanceRuntime,
} from './contexts/definition'
import {
  createFinanceAmountFormatter,
  financeEntryKinds,
  financeEntryTypes,
  financeFeeTypes,
  financePaymentMethods,
  pickFinance,
} from './finance-options'
import { FinanceSkeleton } from './finance-skeleton'
import { FinanceToolbar } from './finance-toolbar'
import { resolveFinanceLabels } from './labels'
import type {
  FinanceBaseProps,
  FinanceContext,
  FinanceExtraProps,
  FinanceGroupBy,
  FinanceLinkedView,
  FinanceRecordBase,
} from './types'

export type FinanceCollectionProps<
  TContext extends FinanceContext,
  TRecord extends FinanceRecordBase,
  TColumn extends string,
  TView extends string,
  TSort extends string,
  TStage extends string,
> = FinanceBaseProps<TContext, TRecord, TColumn, TView, TSort, TStage> &
  FinanceExtraProps & {
    definition: FinanceDefinition<TRecord, TColumn, TView, TSort>
  }

const noOptions: never[] = []
const noIds: string[] = []
const noLinkedViews: readonly FinanceLinkedView[] = []
const titleColumn = 'title'

function fieldOf<TRecord extends FinanceRecordBase, TColumn extends string>(
  definition: Pick<
    FinanceDefinition<TRecord, TColumn, string, string>,
    'fields'
  >,
  id: TColumn,
): FinanceField<TRecord> | undefined {
  if (id === titleColumn) return undefined
  return definition.fields[id as Exclude<TColumn, 'title'>]
}

export function FinanceCollection<
  TContext extends FinanceContext,
  TRecord extends FinanceRecordBase,
  TColumn extends string,
  TView extends string,
  TSort extends string,
  TStage extends string,
>(
  props: Readonly<
    FinanceCollectionProps<TContext, TRecord, TColumn, TView, TSort, TStage>
  >,
) {
  const {
    accountFilter: accountFilterProp,
    accounts = noOptions,
    cases = noOptions,
    categories = noOptions,
    className,
    clients = noOptions,
    collapsedGroupIds,
    context: contextName,
    counts,
    currency = 'BRL',
    definition,
    error,
    exporting = false,
    feeTypeFilter: feeTypeFilterProp,
    kindFilter: kindFilterProp,
    filtered = false,
    groupBy: groupByProp,
    labels: labelsProp,
    locale = 'pt-BR',
    methodFilter: methodFilterProp,
    onAccountChange,
    onAccountFilterChange,
    onAmountChange,
    onCategoryChange,
    onCollapsedGroupIdsChange,
    onContact,
    onCreate,
    onDueChange,
    onExport,
    onFeeTypeFilterChange,
    onKindFilterChange,
    onGroupByChange,
    onIssueCharge,
    onMarkCollected,
    onMethodFilterChange,
    onOpen,
    onOwnerChange,
    onOwnerFilterChange,
    onPageChange,
    onPeriodChange,
    onReissueCharge,
    onRetry,
    onSavedViewCreate,
    onSavedViewDelete,
    onSavedViewDuplicate,
    onSavedViewRename,
    onSavedViewSelect,
    onSavedViewUpdate,
    onSavePreference,
    onSelectedIdsChange,
    onSortChange,
    onStageChange,
    onStageFilterChange,
    onTypeFilterChange,
    onViewChange,
    onVisibleColumnsChange,
    ownerFilter: ownerFilterProp,
    owners = noOptions,
    ownersLoading = false,
    page: pageProp,
    pageCount,
    pageSize,
    pending,
    period: periodProp,
    records,
    savedViewId,
    savedViewModified,
    savedViews,
    savedViewsLoading,
    savedViewsPending,
    selectedIds: selectedIdsProp,
    sort: sortProp,
    stageFilter: stageFilterProp,
    timeZone,
    total,
    typeFilter: typeFilterProp,
    linkedViewId = null,
    linkedViews = noLinkedViews,
    onLinkedViewSelect,
    view: viewProp,
    viewOrder,
    views: viewsProp,
    visibleColumns: visibleColumnsProp,
  } = props
  const extras: FinanceExtraProps = props
  const labels = useMemo(() => resolveFinanceLabels(labelsProp), [labelsProp])
  const contextLabels = definition.labels(labels)
  const title = 'title' as TColumn
  const { stageColumn } = definition
  const stageLabel = stageColumn ? contextLabels.columns[stageColumn] : null

  const offeredViews = useMemo<readonly TView[]>(() => {
    const narrowed = viewsProp?.filter((item) =>
      definition.views.includes(item),
    )
    return narrowed?.length ? narrowed : definition.views
  }, [definition, viewsProp])
  const [view, setView] = useControllable<TView>(
    viewProp,
    offeredViews.find((item) => item === 'all') ?? (offeredViews[0] as TView),
    onViewChange,
  )
  const switcher = useMemo(() => {
    const ids: string[] = [...offeredViews, ...linkedViews.map(({ id }) => id)]
    const rank = (id: string) => {
      const index = viewOrder?.indexOf(id) ?? -1
      return index === -1 ? ids.length + ids.indexOf(id) : index
    }
    return {
      counts: {
        ...counts,
        ...Object.fromEntries(
          linkedViews.flatMap(({ count, id }) =>
            count === undefined ? [] : [[id, count]],
          ),
        ),
      } as Partial<Record<string, number>>,
      labels: {
        ...contextLabels.views,
        ...Object.fromEntries(linkedViews.map(({ id, label }) => [id, label])),
      } as Record<string, string>,
      linked: new Set(linkedViews.map(({ id }) => id)),
      views: [...ids].sort((a, b) => rank(a) - rank(b)),
    }
  }, [contextLabels.views, counts, linkedViews, offeredViews, viewOrder])
  const [groupBy, setGroupBy] = useControllable<FinanceGroupBy | null>(
    groupByProp,
    null,
    onGroupByChange,
  )
  const [visibleColumnList, setVisibleColumnList] = useControllable<
    readonly TColumn[]
  >(
    visibleColumnsProp,
    definition.defaultVisibleColumns,
    onVisibleColumnsChange
      ? (next) => onVisibleColumnsChange([...next])
      : undefined,
  )
  const visibleColumns = useMemo<ReadonlySet<TColumn>>(
    () => new Set<TColumn>([...visibleColumnList, title]),
    [title, visibleColumnList],
  )
  const [sort, setSort] = useControllable<TSort | null>(
    sortProp,
    null,
    onSortChange,
  )
  const [stageFilter, setStageFilter] = useControllable<TStage[]>(
    stageFilterProp,
    noIds as TStage[],
    onStageFilterChange,
  )
  const [ownerFilter, setOwnerFilter] = useControllable<string | null>(
    ownerFilterProp,
    null,
    onOwnerFilterChange,
  )
  const [accountFilter, setAccountFilter] = useControllable<string | null>(
    accountFilterProp,
    null,
    onAccountFilterChange,
  )
  const [typeFilter, setTypeFilter] = useControllable<string | null>(
    typeFilterProp,
    null,
    onTypeFilterChange
      ? (next) => onTypeFilterChange(pickFinance(financeEntryTypes, next))
      : undefined,
  )
  const [kindFilter, setKindFilter] = useControllable<string | null>(
    kindFilterProp,
    null,
    onKindFilterChange
      ? (next) => onKindFilterChange(pickFinance(financeEntryKinds, next))
      : undefined,
  )
  const [feeTypeFilter, setFeeTypeFilter] = useControllable<string | null>(
    feeTypeFilterProp,
    null,
    onFeeTypeFilterChange
      ? (next) => onFeeTypeFilterChange(pickFinance(financeFeeTypes, next))
      : undefined,
  )
  const [methodFilter, setMethodFilter] = useControllable<string | null>(
    methodFilterProp,
    null,
    onMethodFilterChange
      ? (next) => onMethodFilterChange(pickFinance(financePaymentMethods, next))
      : undefined,
  )
  const [period, setPeriod] = useControllable<string | null>(
    periodProp,
    null,
    onPeriodChange,
  )
  const [selectedIds, setSelectedIds] = useControllable<string[]>(
    selectedIdsProp,
    noIds,
    onSelectedIdsChange,
  )
  const [page, setPage] = useControllable(pageProp, 1, onPageChange)

  const openRecord = useStableHandler(onOpen)
  const changeOwner = useStableHandler(onOwnerChange)
  const changeDue = useStableHandler(onDueChange)
  const changeAmount = useStableHandler(onAmountChange)
  const changeAccount = useStableHandler(onAccountChange)
  const changeCategory = useStableHandler(onCategoryChange)
  const contact = useStableHandler(onContact)
  const issueCharge = useStableHandler(onIssueCharge)
  const reissueCharge = useStableHandler(onReissueCharge)
  const markCollected = useStableHandler(onMarkCollected)
  const changeStage = useStableHandler(onStageChange)

  const stages = useMemo(
    () => definition.stages?.({ labels }) ?? [],
    [definition, labels],
  )

  const formatAmount = useMemo(
    () => createFinanceAmountFormatter(currency, locale),
    [currency, locale],
  )

  const fieldContext = useMemo<FinanceFieldContext>(
    () => ({
      accounts,
      cases,
      categories,
      clients,
      formatAmount,
      labels,
      locale,
      onAccountChange: changeAccount,
      onAmountChange: changeAmount,
      onCategoryChange: changeCategory,
      onContact: contact,
      onDueChange: changeDue,
      onIssueCharge: issueCharge,
      onMarkCollected: markCollected,
      onOwnerChange: changeOwner,
      onReissueCharge: reissueCharge,
      onStageChange: changeStage
        ? (recordId, stage) => changeStage(recordId, stage as TStage)
        : undefined,
      owners,
      stages,
      timeZone,
    }),
    [
      accounts,
      cases,
      categories,
      changeAccount,
      changeAmount,
      changeCategory,
      changeDue,
      changeOwner,
      changeStage,
      clients,
      contact,
      formatAmount,
      issueCharge,
      labels,
      locale,
      markCollected,
      owners,
      reissueCharge,
      stages,
      timeZone,
    ],
  )

  const filterState: FinanceFilterState = {
    account: accountFilter,
    feeType: feeTypeFilter,
    kind: kindFilter,
    method: methodFilter,
    period,
    type: typeFilter,
  }
  const setFilter: FinanceRuntime['setFilter'] = (key, value) => {
    if (key === 'account') setAccountFilter(value)
    if (key === 'feeType') setFeeTypeFilter(value)
    if (key === 'kind') setKindFilter(value)
    if (key === 'method') setMethodFilter(value)
    if (key === 'period') setPeriod(value)
    if (key === 'type') setTypeFilter(value)
  }
  const runtime: FinanceRuntime = {
    ...fieldContext,
    extras,
    filters: filterState,
    setFilter,
  }

  const groupings = useMemo(
    () => [
      ...(definition.getStageId && stageLabel
        ? [
            {
              getGroupId: definition.getStageId,
              id: 'stage' as const,
              label: stageLabel,
              options: stages.map(({ id, label }) => ({ id, label })),
            },
          ]
        : []),
      ...(definition.kind
        ? [
            {
              getGroupId: definition.kind.getKind,
              id: 'kind' as const,
              label: contextLabels.columns[definition.kind.column],
              options: definition.kind.options(labels),
            },
          ]
        : []),
      ...(definition.client
        ? [
            {
              getGroupId: definition.client.getId,
              id: 'client' as const,
              label: contextLabels.columns[definition.client.column],
              options: clients.map(({ id, label }) => ({ id, label })),
              unassignedLabel: labels.noClient,
            },
          ]
        : []),
      ...(definition.case
        ? [
            {
              getGroupId: definition.case.getId,
              id: 'case' as const,
              label: contextLabels.columns[definition.case.column],
              options: cases.map(({ id, label }) => ({ id, label })),
              unassignedLabel: labels.noCase,
            },
          ]
        : []),
      ...(definition.getOwnerId
        ? [
            {
              getGroupId: definition.getOwnerId,
              id: 'owner' as const,
              label: labels.owner,
              options: owners.map(({ id, label }) => ({ id, label })),
              unassignedLabel: labels.unassigned,
            },
          ]
        : []),
    ],
    [
      cases,
      clients,
      contextLabels,
      definition,
      labels,
      owners,
      stageLabel,
      stages,
    ],
  )

  const collection = useMemo<DataCollectionDefinition<TRecord>>(
    () => ({
      getKey: (item) => item.id,
      getLabel: (item) => item.title,
      groupings,
      records,
    }),
    [groupings, records],
  )

  const activeGroupBy: FinanceGroupBy | null =
    groupings.find(({ id }) => id === groupBy)?.id ?? null

  const tableRecords = useMemo(() => {
    const dimension = groupings.find(({ id }) => id === activeGroupBy)
    if (!dimension) return records
    const rank = new Map(
      dimension.options.map((option, index) => [option.id, index]),
    )
    const rankOf = (item: TRecord) => {
      const groupId = dimension.getGroupId(item)
      if (groupId === null) return rank.size + 1
      return rank.get(groupId) ?? rank.size
    }
    return [...records].sort((a, b) => rankOf(a) - rankOf(b))
  }, [activeGroupBy, groupings, records])

  const selectable = Boolean(
    definition.selectionActions &&
      (selectedIdsProp ||
        onSelectedIdsChange ||
        definition.canSelect?.(extras)),
  )
  const showRowActions = Boolean(
    definition.rowActions && (definition.hasRowActions?.(extras) ?? true),
  )

  const columns = useMemo<DataTableColumnDef<TRecord>[]>(() => {
    const titleLabel = contextLabels.columns[title]
    return [
      ...(selectable
        ? [
            createDataTableSelectColumn<TRecord>({
              getRowLabel: (item) => labels.selectRecord(item.title),
              selectAllLabel: contextLabels.selectAll,
            }),
          ]
        : []),
      {
        accessorFn: (item) => item.title,
        cell: ({ row }) => (
          <span className="min-w-0 truncate font-medium">
            {row.original.title}
          </span>
        ),
        header: titleLabel,
        id: titleColumn,
        meta: { label: titleLabel },
        size: 320,
      },
      ...definition.columns.flatMap((id) => {
        const field = fieldOf(definition, id)
        if (!field) return []
        const label = contextLabels.columns[id]
        return [
          {
            accessorFn: field.accessor,
            cell: ({ row }) => field.render(row.original, fieldContext, label),
            header: label,
            id,
            meta: {
              align: id === 'amount' || id === 'balance' ? 'end' : undefined,
              label,
            },
            size: field.size,
          } satisfies DataTableColumnDef<TRecord>,
        ]
      }),
      ...(showRowActions
        ? [
            {
              cell: ({ row }) =>
                definition.rowActions?.(row.original, fieldContext),
              enableHiding: false,
              header: () => <span className="sr-only">{labels.actions}</span>,
              id: 'actions',
              meta: { align: 'end', label: labels.actions },
              size: 56,
            } satisfies DataTableColumnDef<TRecord>,
          ]
        : []),
    ]
  }, [
    contextLabels,
    definition,
    fieldContext,
    labels,
    selectable,
    showRowActions,
    title,
  ])

  const columnVisibility = useMemo(
    () =>
      Object.fromEntries(
        definition.columns.map((id) => [id, visibleColumns.has(id)]),
      ),
    [definition, visibleColumns],
  )
  const rowSelection = useMemo(
    () => Object.fromEntries(selectedIds.map((id) => [id, true as const])),
    [selectedIds],
  )
  const { table } = useDataTable<TRecord>({
    columnVisibility,
    columns,
    data: tableRecords,
    enableRowSelection: selectable,
    getRowId: (item) => item.id,
    onRowSelectionChange: (selection) =>
      setSelectedIds(Object.keys(selection).filter((id) => selection[id])),
    rowSelection,
  })

  const loadState = dataCollectionLoadState({
    error,
    labels: { ...labels, ...contextLabels },
    onRetry,
    pending,
    skeleton: (
      <FinanceSkeleton
        cells={definition.columns
          .filter((id) => visibleColumns.has(id))
          .map(
            (id) => [id, fieldOf(definition, id)?.skeleton ?? 'title'] as const,
          )}
        label={contextLabels.loading}
      />
    ),
  })

  const hasRecords = total === undefined ? records.length > 0 : total > 0
  const getOpenId = definition.getOpenId ?? ((item: TRecord) => item.id)

  return (
    <DataCollectionFrame
      className={className}
      data-block="finance"
      data-context={contextName}
      height="content"
      notice={loadState ? undefined : definition.notice?.(runtime)}
      title={contextLabels.title}
      toolbar={
        <FinanceToolbar
          columns={definition.settingsColumns.flatMap((id) => {
            const field = fieldOf(definition, id)
            return field
              ? [{ icon: field.icon, id, label: contextLabels.columns[id] }]
              : []
          })}
          createLabel={contextLabels.create}
          exportDisabled={exporting}
          exportLabel={contextLabels.export}
          extraFilters={definition.filters?.(runtime) ?? []}
          groupBy={activeGroupBy}
          groupings={groupings}
          labels={labels}
          left={
            <DataCollectionViewSwitcher<string>
              counts={switcher.counts}
              label={labels.viewList}
              modified={savedViewModified}
              onSavedViewCreate={onSavedViewCreate}
              onSavedViewDelete={onSavedViewDelete}
              onSavedViewDuplicate={onSavedViewDuplicate}
              onSavedViewRename={onSavedViewRename}
              onSavedViewSelect={onSavedViewSelect}
              onSavedViewUpdate={onSavedViewUpdate}
              onViewChange={(next) => {
                if (switcher.linked.has(next)) onLinkedViewSelect?.(next)
                else setView(next as TView)
              }}
              savedViewId={savedViewId}
              savedViewLabels={labels.savedViews}
              savedViews={savedViews}
              savedViewsLoading={savedViewsLoading}
              savedViewsPending={savedViewsPending}
              view={linkedViewId ?? view}
              viewCountName={contextLabels.viewCountName}
              viewLabels={switcher.labels}
              views={switcher.views}
            />
          }
          loading={Boolean(loadState)}
          onCreate={onCreate}
          onExport={onExport}
          onGroupByChange={onGroupByChange ? setGroupBy : undefined}
          onOwnerFilterChange={setOwnerFilter}
          onSavePreference={
            onSavePreference
              ? () =>
                  onSavePreference({
                    context: contextName,
                    groupBy: activeGroupBy,
                    sort,
                    visibleColumns: definition.columns.filter((id) =>
                      visibleColumns.has(id),
                    ),
                  })
              : undefined
          }
          onSortChange={
            onSortChange
              ? (next) =>
                  setSort(
                    definition.sorts.find((item) => item === next) ?? null,
                  )
              : undefined
          }
          onStageFilterChange={(next) => setStageFilter(next as TStage[])}
          onVisibleColumnsChange={(next) =>
            setVisibleColumnList(
              definition.columns.filter(
                (id) => id === title || next.includes(id),
              ),
            )
          }
          ownerFilter={ownerFilter}
          owners={definition.getOwnerId ? owners : noOptions}
          ownersLoading={Boolean(definition.getOwnerId) && ownersLoading}
          sort={sort}
          sorts={definition.sorts.map((id) => ({
            id,
            label: contextLabels.sorts[id],
          }))}
          stageFilter={stageFilter}
          stageLabel={stageLabel}
          stages={stages}
          title={contextLabels.title}
          toolbarLabel={contextLabels.toolbar}
          visibleColumns={visibleColumns}
        />
      }
    >
      {loadState ?? (
        <DataCollection<TRecord>
          collapsedGroupIds={collapsedGroupIds}
          collection={collection}
          emptyGroupMessage={contextLabels.emptyGroup}
          emptyMessage={
            (filtered ? contextLabels.noResult : contextLabels.empty)[view]
          }
          footer={
            pageCount !== undefined && hasRecords ? (
              <CollectionPagination
                buttonLabels={labels.paginationButtons}
                formatRange={labels.pageRange}
                label={contextLabels.pagination}
                onPageChange={setPage}
                page={page}
                pageCount={pageCount}
                pageSize={pageSize}
                total={total}
              />
            ) : undefined
          }
          getGroupToggleLabel={labels.groupToggle}
          getRowCanOpen={definition.getRowCanOpen}
          getRowOpenLabel={(item) => contextLabels.openRecord(item.title)}
          groupBy={activeGroupBy}
          label={contextLabels.title}
          mode="table"
          onCollapsedGroupIdsChange={
            onCollapsedGroupIdsChange
              ? (groupIds) => onCollapsedGroupIdsChange([...groupIds])
              : undefined
          }
          onOpen={
            openRecord ? (item) => openRecord(getOpenId(item)) : undefined
          }
          selectionActions={
            selectable
              ? ({ clearSelection, selectedRows }) => (
                  <ActionBar
                    actions={
                      definition.selectionActions?.({
                        extras,
                        labels,
                        onDone: clearSelection,
                        owners,
                        selectedRows,
                      }) ?? []
                    }
                    clearSelectionLabel={labels.clearSelection}
                    formatSelection={labels.selectedCount}
                    label={contextLabels.selectionActions}
                    onClearSelection={clearSelection}
                    selectedCount={selectedRows.length}
                    selectedRows={selectedRows}
                  />
                )
              : undefined
          }
          table={table}
        />
      )}
    </DataCollectionFrame>
  )
}
