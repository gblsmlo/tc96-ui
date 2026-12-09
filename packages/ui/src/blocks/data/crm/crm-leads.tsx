'use client'

import { InfoIcon } from '@phosphor-icons/react'
import { Alert, AlertDescription } from '@tc96/ui/alert'
import { createAmountFormatter } from '@tc96/ui/helpers/format'
import { ActionBar } from '@tc96/ui/patterns/action-bar/components/action-bar'
import type { CollectionKanbanViewProps } from '@tc96/ui/patterns/collection/composition/collection-layout-outlet'
import { CollectionPagination } from '@tc96/ui/patterns/collection-pagination/components/collection-pagination'
import { useDataTable } from '@tc96/ui/patterns/data-table/use-data-table'
import { useMemo } from 'react'
import {
  DataCollection,
  type DataCollectionDefinition,
} from '../shared/collection/data-collection'
import { DataCollectionFrame } from '../shared/collection/data-collection-frame'
import {
  dataCollectionErrorState,
  disableWhileReloading,
  isDataCollectionReloading,
} from '../shared/collection/data-collection-load-state'
import { dataCollectionTableLoadingAnatomy } from '../shared/collection/data-collection-loading'
import { DataCollectionViewSwitcher } from '../shared/collection/data-collection-view-switcher'
import {
  defaultDataCollectionLocale,
  defaultDataCollectionTimeZone,
} from '../shared/collection/labels'
import {
  useControllable,
  useStableHandler,
} from '../shared/collection/use-controllable'
import {
  createCrmLeadsColumns,
  crmLeadsColumnSkeletons,
} from './crm-leads-columns'
import type { CrmLeadsFieldContext } from './crm-leads-fields'
import { resolveCrmLeadsLabels } from './crm-leads-labels'
import {
  activeCrmLeadsStages,
  canMoveCrmLead,
  crmLeadsOrigins,
  crmLeadsViews,
} from './crm-leads-options'
import { renderCrmLeadsKanbanCard } from './crm-leads-records'
import { createCrmLeadsSelectionActions } from './crm-leads-selection-actions'
import { CrmLeadsToolbar } from './crm-leads-toolbar'
import type {
  CrmLead,
  CrmLeadsArchived,
  CrmLeadsGroupBy,
  CrmLeadsMode,
  CrmLeadsOrigin,
  CrmLeadsProps,
  CrmLeadsSort,
  CrmLeadsView,
} from './types'

export {
  crmLeadsGroupings,
  crmLeadsModes,
  crmLeadsOrigins,
  crmLeadsSorts,
} from './crm-leads-options'

const defaultCurrency = 'BRL'
const crmLeadsAllView = 'all'
const stageColumnPrefix = 'stage:'

const noOwners: NonNullable<CrmLeadsProps['owners']> = []
const noStages: NonNullable<CrmLeadsProps['stages']> = []
const noOptions: NonNullable<CrmLeadsProps['tags']> = []
const noIds: string[] = []

const stageIdOf = (columnId: string) =>
  columnId.startsWith(stageColumnPrefix)
    ? columnId.slice(stageColumnPrefix.length)
    : columnId

/** The leads as a board by stage, owner or origin or as a table, with one toolbar menu per setting: the filter with its count, the layout, the sort and the grouping, plus a view switcher with saved views. Composes the collection toolbar, `ActionBar`, the view settings sections, `CollectionPagination` and the text and tags properties. Controlled: it never filters, sorts or pages `leads`; every text is a key of `labels`. */
export function CrmLeads({
  archivedFilter: archivedFilterProp,
  boardHasMore = false,
  className,
  counts,
  currency = defaultCurrency,
  error,
  filtered = false,
  groupBy: groupByProp,
  labels: labelsProp,
  leads,
  locale = defaultDataCollectionLocale,
  mode: modeProp,
  onArchivedFilterChange,
  onBulkArchive,
  onBulkOwnerChange,
  onBulkStageChange,
  onCreate,
  onCreateInStage,
  onGroupByChange,
  onModeChange,
  onOpen,
  onOriginChange,
  onOriginFilterChange,
  onOwnerChange,
  onOwnerFilterChange,
  onPageChange,
  onRetry,
  onSavedViewCreate,
  onSavedViewDelete,
  onSavedViewDuplicate,
  onSavedViewRename,
  onSavedViewSelect,
  onSavedViewUpdate,
  onSelectedIdsChange,
  onSortChange,
  onStageChange,
  onStageFilterChange,
  onTagFilterChange,
  originFilter: originFilterProp,
  ownerFilter: ownerFilterProp,
  owners = noOwners,
  page: pageProp,
  pageCount,
  pageSize,
  pending,
  savedViewId,
  savedViewModified,
  savedViews,
  savedViewsLoading = false,
  savedViewsPending,
  selectedIds: selectedIdsProp,
  sort: sortProp,
  stageFilter: stageFilterProp,
  stageValues,
  stages = noStages,
  tagFilter: tagFilterProp,
  tags = noOptions,
  timeZone = defaultDataCollectionTimeZone,
  total,
}: Readonly<CrmLeadsProps>) {
  const labels = useMemo(() => resolveCrmLeadsLabels(labelsProp), [labelsProp])
  const [mode, setMode] = useControllable<CrmLeadsMode>(
    modeProp,
    'kanban',
    onModeChange,
  )
  const [groupBy, setGroupBy] = useControllable<CrmLeadsGroupBy>(
    groupByProp,
    'stage',
    onGroupByChange,
  )
  const [sort, setSort] = useControllable<CrmLeadsSort>(
    sortProp,
    'created',
    onSortChange,
  )
  const [stageFilter, setStageFilter] = useControllable<string | null>(
    stageFilterProp,
    null,
    onStageFilterChange,
  )
  const [ownerFilter, setOwnerFilter] = useControllable<string | null>(
    ownerFilterProp,
    null,
    onOwnerFilterChange,
  )
  const [originFilter, setOriginFilter] =
    useControllable<CrmLeadsOrigin | null>(
      originFilterProp,
      null,
      onOriginFilterChange,
    )
  const [tagFilter, setTagFilter] = useControllable<string[]>(
    tagFilterProp,
    noIds,
    onTagFilterChange,
  )
  const [archivedFilter, setArchivedFilter] =
    useControllable<CrmLeadsArchived | null>(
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

  const openLead = useStableHandler(onOpen)
  const changeOrigin = useStableHandler(onOriginChange)
  const changeOwner = useStableHandler(onOwnerChange)
  const changeStage = useStableHandler(onStageChange)
  const createInStage = useStableHandler(onCreateInStage)

  const formatMoney = useMemo(() => {
    const formatter = createAmountFormatter({ currency, locale })
    return (cents: number) => formatter.format(cents / 100)
  }, [currency, locale])

  const context = useMemo<CrmLeadsFieldContext>(
    () => ({
      formatMoney,
      labels,
      locale,
      onOpen: openLead,
      onOriginChange: changeOrigin,
      onOwnerChange: changeOwner,
      onStageChange: changeStage,
      owners,
      stages,
      tags,
      timeZone,
    }),
    [
      changeOrigin,
      changeOwner,
      changeStage,
      formatMoney,
      labels,
      locale,
      openLead,
      owners,
      stages,
      tags,
      timeZone,
    ],
  )

  const selectable = Boolean(
    selectedIdsProp ||
      onSelectedIdsChange ||
      onBulkArchive ||
      onBulkOwnerChange ||
      onBulkStageChange,
  )

  const collection = useMemo<DataCollectionDefinition<CrmLead>>(() => {
    const holds = (match: (lead: CrmLead) => boolean) => leads.some(match)
    return {
      getKey: (item) => item.id,
      getLabel: (item) => item.title,
      groupings: [
        {
          getGroupId: (item) => item.stageId,
          id: 'stage',
          label: labels.groupings.stage,
          options: stages
            .filter(
              (stage) =>
                !stage.inactive || holds((lead) => lead.stageId === stage.id),
            )
            .map(({ id, label }) => ({ id, label })),
        },
        {
          getGroupId: (item) => item.ownerId,
          id: 'owner',
          label: labels.groupings.owner,
          options: owners
            .filter((owner) => holds((lead) => lead.ownerId === owner.id))
            .map(({ id, label }) => ({ id, label })),
          unassignedLabel: labels.unassigned,
        },
        {
          getGroupId: (item) => item.origin,
          id: 'origin',
          label: labels.groupings.origin,
          options: crmLeadsOrigins
            .filter((origin) => holds((lead) => lead.origin === origin))
            .map((origin) => ({ id: origin, label: labels.origins[origin] })),
        },
      ],
      records: leads,
    }
  }, [labels, leads, owners, stages])

  const kanban = useMemo<CollectionKanbanViewProps<CrmLead>>(() => {
    const byStage = groupBy === 'stage'
    const activeStageOf = (stageId: string | null) =>
      stages.find((stage) => stage.id === stageId && !stage.inactive)
    return {
      emptyGroupLabel: labels.emptyColumn,
      getGroupActions:
        byStage && createInStage
          ? (column) => {
              const stage = activeStageOf(stageIdOf(column.id))
              if (!stage) return undefined
              return {
                addLabel: labels.createInStage(stage.label),
                onRecordAdd: () => createInStage(stage.id),
              }
            }
          : undefined,
      onRecordMove:
        byStage && changeStage
          ? ({ card, targetGroup }) => {
              const stage = activeStageOf(targetGroup.value)
              if (stage && stage.id !== card.stageId && canMoveCrmLead(card))
                changeStage(card.id, stage.id)
              return false
            }
          : undefined,
      renderGroupTitle: (column) => {
        const value =
          byStage && stageValues
            ? (stageValues[stageIdOf(column.id)] ?? 0)
            : column.cards.reduce(
                (sum, lead) => sum + (lead.valueCents ?? 0),
                0,
              )
        return (
          <>
            {column.title}
            {value > 0 ? (
              <span
                className="ms-2 font-normal text-muted-foreground text-xs tabular-nums"
                data-slot="crm-leads-column-value"
              >
                {formatMoney(value)}
              </span>
            ) : null}
          </>
        )
      },
    }
  }, [
    changeStage,
    createInStage,
    formatMoney,
    groupBy,
    labels,
    stageValues,
    stages,
  ])

  const columns = useMemo(
    () => createCrmLeadsColumns(context, selectable),
    [context, selectable],
  )
  const rowSelection = useMemo(
    () => Object.fromEntries(selectedIds.map((id) => [id, true as const])),
    [selectedIds],
  )
  const { table } = useDataTable<CrmLead>({
    columns,
    data: leads,
    enableRowSelection: selectable,
    getRowId: (item) => item.id,
    onRowSelectionChange: (selection) =>
      setSelectedIds(Object.keys(selection).filter((id) => selection[id])),
    rowSelection,
  })

  const isReloading = isDataCollectionReloading(pending, leads.length)

  const loading = Boolean(pending && !isReloading)

  const loadState = dataCollectionErrorState({
    error: error && !loading,
    labels,
    onRetry,
  })
  const busy = loading || loadState !== null

  const isBoard = mode === 'kanban'
  const hasRecords = total === undefined ? leads.length > 0 : total > 0

  return (
    <DataCollectionFrame
      className={className}
      data-block="crm"
      notice={
        isBoard && boardHasMore && !busy ? (
          <Alert role="status" variant="info">
            <InfoIcon aria-hidden="true" />
            <AlertDescription>{labels.boardHasMore}</AlertDescription>
          </Alert>
        ) : undefined
      }
      title={labels.title}
      toolbar={
        <CrmLeadsToolbar
          archivedFilter={archivedFilter}
          groupBy={groupBy}
          labels={labels}
          loading={busy}
          mode={mode}
          onArchivedFilterChange={
            onArchivedFilterChange ? setArchivedFilter : undefined
          }
          onCreate={onCreate}
          onGroupByChange={setGroupBy}
          onModeChange={setMode}
          onOriginFilterChange={
            onOriginFilterChange ? setOriginFilter : undefined
          }
          onOwnerFilterChange={onOwnerFilterChange ? setOwnerFilter : undefined}
          onSortChange={onSortChange ? setSort : undefined}
          onStageFilterChange={onStageFilterChange ? setStageFilter : undefined}
          onTagFilterChange={onTagFilterChange ? setTagFilter : undefined}
          originFilter={originFilter}
          ownerFilter={ownerFilter}
          owners={owners}
          sort={sort}
          stageFilter={stageFilter}
          stages={activeCrmLeadsStages(stages)}
          tagFilter={tagFilter}
          tags={tags}
          viewSwitcher={
            <DataCollectionViewSwitcher<CrmLeadsView>
              counts={counts}
              label={labels.viewList}
              locale={locale}
              modified={savedViewModified}
              onSavedViewCreate={onSavedViewCreate}
              onSavedViewDelete={onSavedViewDelete}
              onSavedViewDuplicate={onSavedViewDuplicate}
              onSavedViewRename={onSavedViewRename}
              onSavedViewSelect={onSavedViewSelect}
              onSavedViewUpdate={onSavedViewUpdate}
              onViewChange={() => onSavedViewSelect?.(null)}
              savedViewId={savedViewId}
              savedViewLabels={labels.savedViews}
              savedViews={savedViews}
              savedViewsLoading={savedViewsLoading}
              savedViewsPending={savedViewsPending}
              view={crmLeadsAllView}
              viewCountName={labels.viewCountName}
              viewLabels={labels.views}
              views={crmLeadsViews}
            />
          }
        />
      }
    >
      {loadState ?? (
        <DataCollection<CrmLead>
          loading={pending}
          loadingAnatomy={dataCollectionTableLoadingAnatomy(
            table,
            crmLeadsColumnSkeletons,
          )}
          loadingLabel={labels.loading}
          collection={collection}
          emptyMessage={filtered ? labels.noResult : labels.empty}
          footer={
            !isBoard && pageCount !== undefined && (hasRecords || loading) ? (
              <CollectionPagination
                buttonLabels={labels.paginationButtons}
                formatRange={labels.pageRange}
                label={labels.pagination}
                loading={loading}
                onPageChange={setPage}
                page={page}
                pageCount={pageCount}
                pageSize={pageSize}
                total={total}
              />
            ) : undefined
          }
          getRowOpenLabel={(item) => labels.openRecord(item.title)}
          groupBy={isBoard ? groupBy : null}
          kanban={kanban}
          label={labels.title}
          mode={mode}
          onOpen={openLead ? (item) => openLead(item.id) : undefined}
          renderKanbanRecord={renderCrmLeadsKanbanCard(context)}
          selectionActions={
            selectable
              ? ({ clearSelection, selectedCount, selectedRows }) => (
                  <ActionBar
                    actions={disableWhileReloading(
                      createCrmLeadsSelectionActions({
                        labels,
                        onBulkArchive,
                        onBulkOwnerChange,
                        onBulkStageChange,
                        onDone: clearSelection,
                        owners,
                        selectedRows,
                        stages,
                      }),
                      isReloading,
                    )}
                    clearSelectionLabel={labels.clearSelection}
                    formatSelection={labels.selectedCount}
                    label={labels.selectionActions}
                    onClearSelection={clearSelection}
                    selectedCount={selectedCount}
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
