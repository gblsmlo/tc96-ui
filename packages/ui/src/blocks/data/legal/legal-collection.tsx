'use client'

import { createAmountFormatter } from '@tc96/ui/helpers/format'
import { propertyIcons } from '@tc96/ui/lib/vocabulary'
import { ActionBar } from '@tc96/ui/patterns/action-bar/components/action-bar'
import type { CollectionKanbanViewProps } from '@tc96/ui/patterns/collection/composition/collection-layout-outlet'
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
import { DataCollectionKanbanCard } from '../shared/collection/data-collection-record-parts'
import { DataCollectionViewSwitcher } from '../shared/collection/data-collection-view-switcher'
import {
  useControllable,
  useStableHandler,
} from '../shared/collection/use-controllable'
import type {
  LegalDefinition,
  LegalField,
  LegalFieldContext,
} from './contexts/definition'
import { resolveLegalLabels } from './labels'
import { LegalLoadMore } from './legal-load-more'
import { legalModes } from './legal-options'
import { LegalRecordActions } from './legal-record-actions'
import { createLegalSelectionActions } from './legal-selection-actions'
import { LegalSkeleton } from './legal-skeleton'
import { LegalToolbar } from './legal-toolbar'
import type {
  LegalArchived,
  LegalBaseProps,
  LegalContext,
  LegalFilter,
  LegalGroupBy,
  LegalMatterExtraProps,
  LegalMode,
  LegalPole,
  LegalRecordBase,
  LegalSituation,
} from './types'

export type LegalCollectionProps<
  TContext extends LegalContext,
  TRecord extends LegalRecordBase,
  TColumn extends string,
  TView extends string,
  TSort extends string,
  TStage extends string,
> = Omit<
  LegalBaseProps<TContext, TRecord, TColumn, TView, TSort, TStage>,
  'onCreate'
> &
  LegalMatterExtraProps & {
    definition: LegalDefinition<TRecord, TColumn, TView, TSort>
    onCreate?: (kind: string | null) => void
  }

const noOptions: never[] = []
const noIds: string[] = []
const noFilters: readonly LegalFilter[] = []
const actionsColumn = 'actions'
const titleColumn = 'title'

function fieldOf<TRecord extends LegalRecordBase, TColumn extends string>(
  definition: Pick<LegalDefinition<TRecord, TColumn, string, string>, 'fields'>,
  id: TColumn,
): LegalField<TRecord> | undefined {
  if (id === titleColumn) return undefined
  return definition.fields[id as Exclude<TColumn, 'title'>]
}

export function LegalCollection<
  TContext extends LegalContext,
  TRecord extends LegalRecordBase,
  TColumn extends string,
  TView extends string,
  TSort extends string,
  TStage extends string,
>({
  archivedFilter: archivedFilterProp,
  className,
  clientFilter: clientFilterProp,
  clients = noOptions,
  clientsLoading = false,
  collapsedGroupIds,
  context: contextName,
  counts,
  currency = 'BRL',
  definition,
  error,
  filtered = false,
  filters = noFilters,
  groupBy: groupByProp,
  hasMore = false,
  labels: labelsProp,
  loadingMore = false,
  loadMoreError = false,
  locale = 'pt-BR',
  mode: modeProp,
  modes = legalModes,
  onArchivedFilterChange,
  onBulkArchive,
  onBulkOwnerChange,
  onBulkStageChange,
  onBulkTagAdd,
  onClientFilterChange,
  onCollapsedGroupIdsChange,
  onCreate,
  onGroupByChange,
  onLoadMore,
  onModeChange,
  onOpen,
  onOwnerChange,
  onOwnerFilterChange,
  onPageChange,
  onPoleFilterChange,
  onRetry,
  onSavedViewCreate,
  onSavedViewDelete,
  onSavedViewDuplicate,
  onSavedViewRename,
  onSavedViewSelect,
  onSavedViewUpdate,
  onSavePreference,
  onSelectedIdsChange,
  onSituationFilterChange,
  onSortChange,
  onStageChange,
  onStageFilterChange,
  onTagFilterChange,
  onTagsChange,
  onBulkUnarchive,
  onViewChange,
  onVisibleColumnsChange,
  ownerFilter: ownerFilterProp,
  owners = noOptions,
  ownersLoading = false,
  page: pageProp,
  pageCount,
  pageSize,
  pending,
  phases = noOptions,
  phasesLoading = false,
  poleFilter: poleFilterProp,
  recordActions,
  records,
  savedViewId,
  savedViewModified,
  savedViews,
  savedViewsLoading,
  savedViewsPending,
  selectedIds: selectedIdsProp,
  selectionActions,
  selectionNotice,
  situationFilter: situationFilterProp,
  sort: sortProp,
  stageFilter: stageFilterProp,
  tagFilter: tagFilterProp,
  tags = noOptions,
  tagsLoading = false,
  timeZone,
  total,
  view: viewProp,
  views: viewsProp,
  visibleColumns: visibleColumnsProp,
}: Readonly<
  LegalCollectionProps<TContext, TRecord, TColumn, TView, TSort, TStage>
>) {
  const labels = useMemo(() => resolveLegalLabels(labelsProp), [labelsProp])
  const contextLabels = definition.labels(labels)
  const title = 'title' as TColumn
  const { stageColumn } = definition
  const stageLabel = stageColumn ? contextLabels.columns[stageColumn] : null

  const offeredModes = useMemo<readonly LegalMode[]>(
    () =>
      stageColumn
        ? legalModes.filter((item) => modes.includes(item))
        : legalModes.filter((item) => item === 'table'),
    [modes, stageColumn],
  )
  const [modeValue, setMode] = useControllable<LegalMode>(
    modeProp,
    offeredModes[0] ?? 'table',
    onModeChange,
  )
  const mode = offeredModes.includes(modeValue)
    ? modeValue
    : (offeredModes[0] ?? 'table')
  const offeredViews = useMemo<readonly TView[]>(
    () =>
      viewsProp
        ? definition.views.filter((item) => viewsProp.includes(item))
        : definition.views,
    [definition, viewsProp],
  )
  const [view, setView] = useControllable<TView>(
    viewProp,
    offeredViews.find((item) => item === 'all') ?? (offeredViews[0] as TView),
    onViewChange,
  )
  const [groupBy, setGroupBy] = useControllable<LegalGroupBy | null>(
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
  const [clientFilter, setClientFilter] = useControllable<string | null>(
    clientFilterProp,
    null,
    onClientFilterChange,
  )
  const [tagFilter, setTagFilter] = useControllable<string[]>(
    tagFilterProp,
    noIds,
    onTagFilterChange,
  )
  const [poleFilter, setPoleFilter] = useControllable<LegalPole | null>(
    poleFilterProp,
    null,
    onPoleFilterChange,
  )
  const [situationFilter, setSituationFilter] =
    useControllable<LegalSituation | null>(
      situationFilterProp,
      null,
      onSituationFilterChange,
    )
  const [archivedFilter, setArchivedFilter] =
    useControllable<LegalArchived | null>(
      archivedFilterProp,
      null,
      onArchivedFilterChange,
    )
  const [selectedIds, setSelectedIds] = useControllable<string[]>(
    selectedIdsProp,
    noIds,
    onSelectedIdsChange,
  )
  const [page, setPage] = useControllable(pageProp, 1, onPageChange)

  const openRecord = useStableHandler(onOpen)
  const changeOwner = useStableHandler(onOwnerChange)
  const changeStage = useStableHandler(onStageChange)
  const changeTags = useStableHandler(onTagsChange)

  const stages = useMemo(
    () => definition.stages?.({ labels, phases }) ?? [],
    [definition, labels, phases],
  )
  const viewStages = useMemo(
    () =>
      definition.stagesForView
        ? definition.stagesForView(view, stages)
        : stages,
    [definition, stages, view],
  )

  const formatAmount = useMemo(() => {
    const formatter = createAmountFormatter({ currency, locale })
    return (cents: number) => formatter.format(cents / 100)
  }, [currency, locale])

  const fieldContext = useMemo<LegalFieldContext>(
    () => ({
      formatAmount,
      labels,
      locale,
      onOwnerChange: changeOwner,
      onStageChange: changeStage
        ? (recordId, stageId) => changeStage(recordId, stageId as TStage)
        : undefined,
      onTagsChange: changeTags,
      owners,
      stages,
      tags,
      tagsLoading,
      timeZone,
    }),
    [
      changeOwner,
      changeStage,
      changeTags,
      formatAmount,
      labels,
      locale,
      owners,
      stages,
      tags,
      tagsLoading,
      timeZone,
    ],
  )

  const groupings = useMemo(
    () => [
      ...(definition.getStageId && stageLabel
        ? [
            {
              getGroupId: definition.getStageId,
              id: 'stage' as const,
              label: stageLabel,
              options: viewStages.map(({ id, label }) => ({ id, label })),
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
    [contextLabels, definition, labels, owners, stageLabel, viewStages],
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

  const activeGroupBy: LegalGroupBy | null =
    mode === 'kanban'
      ? (groupings.find(({ id }) => id === groupBy)?.id ??
        groupings[0]?.id ??
        null)
      : (groupings.find(({ id }) => id === groupBy)?.id ?? null)

  const tableRecords = useMemo(() => {
    const dimension =
      mode === 'table'
        ? groupings.find(({ id }) => id === activeGroupBy)
        : undefined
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
  }, [activeGroupBy, groupings, mode, records])

  const selectable = Boolean(
    selectedIdsProp ||
      onSelectedIdsChange ||
      onBulkArchive ||
      onBulkOwnerChange ||
      onBulkStageChange ||
      onBulkTagAdd ||
      onBulkUnarchive ||
      selectionActions,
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
          <span className="flex min-w-0 items-center gap-2">
            <span className="min-w-0 truncate font-medium">
              {row.original.title}
            </span>
            {definition.mark?.(row.original, fieldContext)}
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
            meta: { label },
            size: field.size,
          } satisfies DataTableColumnDef<TRecord>,
        ]
      }),
      ...(recordActions
        ? [
            {
              cell: ({ row }) => (
                <LegalRecordActions
                  actions={recordActions(row.original)}
                  label={labels.recordActions(row.original.title)}
                />
              ),
              enableSorting: false,
              header: labels.actions,
              id: actionsColumn,
              meta: { label: labels.actions },
              size: 220,
            } satisfies DataTableColumnDef<TRecord>,
          ]
        : []),
    ]
  }, [
    contextLabels,
    definition,
    fieldContext,
    labels,
    recordActions,
    selectable,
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

  const groupedColumn =
    activeGroupBy === 'stage'
      ? stageColumn
      : activeGroupBy === 'kind'
        ? definition.kind?.column
        : activeGroupBy === 'owner'
          ? ('owner' as TColumn)
          : undefined
  const cardColumns = definition.columns.filter(
    (id) => id !== title && id !== groupedColumn && visibleColumns.has(id),
  )
  const renderKanbanRecord = (item: TRecord) => {
    const mark = definition.mark?.(item, fieldContext)
    return (
      <DataCollectionKanbanCard
        caption={[]}
        fields={cardColumns.flatMap((id) => {
          const field = fieldOf(definition, id)
          if (!field) return []
          const label = contextLabels.columns[id]
          return [
            {
              id,
              interactive: field.interactive,
              label,
              value: field.render(item, fieldContext, label),
            },
          ]
        })}
        footer={mark ?? undefined}
        onOpen={openRecord ? () => openRecord(item.id) : undefined}
        openLabel={contextLabels.openRecord(item.title)}
        title={item.title}
      />
    )
  }

  const kanban = useMemo<CollectionKanbanViewProps<TRecord>>(
    () => ({
      emptyGroupLabel: contextLabels.emptyGroup,
      onRecordMove:
        changeStage || changeOwner
          ? ({ card, targetGroup }) => {
              const value = targetGroup.value
              if (card.readOnly || value === null) return false
              if (
                targetGroup.grouping === 'stage' &&
                changeStage &&
                value !== definition.getStageId?.(card) &&
                (!definition.stagesForRecord ||
                  definition
                    .stagesForRecord(card, stages)
                    .some((stage) => stage.id === value))
              )
                changeStage(card.id, value as TStage)
              if (
                targetGroup.grouping === 'owner' &&
                changeOwner &&
                value !== definition.getOwnerId?.(card)
              )
                changeOwner(card.id, value)
              return false
            }
          : undefined,
    }),
    [changeOwner, changeStage, contextLabels.emptyGroup, definition, stages],
  )

  const loadState = dataCollectionLoadState({
    error,
    labels: { ...labels, ...contextLabels },
    onRetry,
    pending,
    skeleton: (
      <LegalSkeleton
        cells={definition.columns
          .filter((id) => visibleColumns.has(id))
          .map(
            (id) => [id, fieldOf(definition, id)?.skeleton ?? 'title'] as const,
          )}
        label={contextLabels.loading}
      />
    ),
  })

  const extraSelectionActions = (
    selectedRows: readonly TRecord[],
    clearSelection: () => void,
  ) => {
    const items = selectionActions?.(selectedRows) ?? []
    if (items.length === 0) return []
    return [
      {
        id: 'record-actions',
        items: items.map((item) => ({
          disabled: item.disabled,
          id: item.id,
          label: item.label,
          onSelect: () => {
            item.onSelect()
            clearSelection()
          },
          variant: item.variant,
        })),
      },
    ]
  }

  const hasRecords = total === undefined ? records.length > 0 : total > 0
  const isMatters = contextName === 'matters'
  const lawsuitFilters = isMatters && view !== 'matter'

  return (
    <DataCollectionFrame
      className={className}
      data-block="legal"
      data-context={contextName}
      height={mode === 'kanban' ? 'fill' : 'content'}
      title={contextLabels.title}
      toolbar={
        <LegalToolbar
          archivedFilter={archivedFilter}
          clientFilter={clientFilter}
          clients={clients}
          clientsLoading={clientsLoading}
          columns={definition.settingsColumns.flatMap((id) => {
            const field = fieldOf(definition, id)
            return field
              ? [{ icon: field.icon, id, label: contextLabels.columns[id] }]
              : []
          })}
          create={
            definition.create?.(labels, view) ?? { label: contextLabels.create }
          }
          filters={filters}
          groupBy={activeGroupBy}
          groupings={groupings}
          labels={labels}
          left={
            <DataCollectionViewSwitcher<TView>
              counts={counts}
              label={labels.viewList}
              modified={savedViewModified}
              onSavedViewCreate={onSavedViewCreate}
              onSavedViewDelete={onSavedViewDelete}
              onSavedViewDuplicate={onSavedViewDuplicate}
              onSavedViewRename={onSavedViewRename}
              onSavedViewSelect={onSavedViewSelect}
              onSavedViewUpdate={onSavedViewUpdate}
              onViewChange={setView}
              savedViewId={savedViewId}
              savedViewLabels={labels.savedViews}
              savedViews={savedViews}
              savedViewsLoading={savedViewsLoading}
              savedViewsPending={savedViewsPending}
              view={view}
              viewCountName={contextLabels.viewCountName}
              viewLabels={contextLabels.views}
              views={offeredViews}
            />
          }
          loading={Boolean(loadState)}
          mode={mode}
          modes={offeredModes}
          onArchivedFilterChange={
            lawsuitFilters && onArchivedFilterChange
              ? setArchivedFilter
              : undefined
          }
          onClientFilterChange={setClientFilter}
          onCreate={onCreate}
          onGroupByChange={onGroupByChange ? setGroupBy : undefined}
          onModeChange={setMode}
          onOwnerFilterChange={setOwnerFilter}
          onPoleFilterChange={
            lawsuitFilters && onPoleFilterChange ? setPoleFilter : undefined
          }
          onSavePreference={
            onSavePreference
              ? () =>
                  onSavePreference({
                    context: contextName,
                    groupBy: activeGroupBy,
                    mode,
                    sort,
                    visibleColumns: definition.columns.filter((id) =>
                      visibleColumns.has(id),
                    ),
                  })
              : undefined
          }
          onSituationFilterChange={
            lawsuitFilters && onSituationFilterChange
              ? setSituationFilter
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
          onTagFilterChange={setTagFilter}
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
          poleFilter={poleFilter}
          situationFilter={situationFilter}
          sort={sort}
          sorts={definition.sorts.map((id) => ({
            id,
            label: contextLabels.sorts[id],
          }))}
          stageFilter={stageFilter}
          stageIcon={
            stageColumn === 'phase' ? propertyIcons.phase : propertyIcons.status
          }
          stageLabel={stageLabel}
          stages={viewStages}
          stagesLoading={isMatters && phasesLoading}
          tagFilter={tagFilter}
          tags={tags}
          tagsLoading={tagsLoading}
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
            mode === 'table' && pageCount !== undefined && hasRecords ? (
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
            ) : onLoadMore ? (
              <LegalLoadMore
                error={loadMoreError}
                errorLabel={labels.loadMoreError}
                hasMore={hasMore}
                label={labels.loadMore}
                loading={loadingMore}
                onLoadMore={onLoadMore}
              />
            ) : undefined
          }
          getGroupToggleLabel={labels.groupToggle}
          getRowOpenLabel={(item) => contextLabels.openRecord(item.title)}
          groupBy={activeGroupBy}
          kanban={kanban}
          label={contextLabels.title}
          mode={mode}
          onCollapsedGroupIdsChange={
            onCollapsedGroupIdsChange
              ? (groupIds) => onCollapsedGroupIdsChange([...groupIds])
              : undefined
          }
          onOpen={openRecord ? (item) => openRecord(item.id) : undefined}
          renderKanbanRecord={renderKanbanRecord}
          selectionActions={
            selectable
              ? ({ clearSelection, selectedRows }) => (
                  <ActionBar
                    actions={[
                      ...createLegalSelectionActions<TRecord>({
                        isArchived: definition.isArchived,
                        labels,
                        onBulkArchive,
                        onBulkOwnerChange: definition.getOwnerId
                          ? onBulkOwnerChange
                          : undefined,
                        onBulkStageChange: onBulkStageChange
                          ? (ids, stageId) =>
                              onBulkStageChange(ids, stageId as TStage)
                          : undefined,
                        onBulkTagAdd,
                        onBulkUnarchive,
                        onDone: clearSelection,
                        ownerLabel: labels.owner,
                        owners,
                        selectedRows,
                        stageLabel,
                        stages: definition.stagesForRecord
                          ? viewStages.filter((stage) =>
                              selectedRows.every((row) =>
                                definition
                                  .stagesForRecord?.(row, viewStages)
                                  .some((option) => option.id === stage.id),
                              ),
                            )
                          : viewStages,
                        tags,
                      }),
                      ...extraSelectionActions(selectedRows, clearSelection),
                    ]}
                    clearSelectionLabel={labels.clearSelection}
                    formatSelection={labels.selectedCount}
                    label={contextLabels.selectionActions}
                    notice={selectionNotice?.(selectedRows)}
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
