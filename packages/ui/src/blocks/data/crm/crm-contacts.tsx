'use client'

import { ActionBar } from '@tc96/ui/patterns/action-bar/components/action-bar'
import { CollectionPagination } from '@tc96/ui/patterns/collection-pagination/components/collection-pagination'
import { useDataTable } from '@tc96/ui/patterns/data-table/use-data-table'
import { useMemo } from 'react'
import {
  DataCollection,
  type DataCollectionDefinition,
} from '../shared/collection/data-collection'
import { DataCollectionFrame } from '../shared/collection/data-collection-frame'
import {
  DataCollectionReloading,
  dataCollectionLoadState,
  disableWhileReloading,
  isDataCollectionReloading,
} from '../shared/collection/data-collection-load-state'
import { DataCollectionViewSwitcher } from '../shared/collection/data-collection-view-switcher'
import {
  useControllable,
  useStableHandler,
} from '../shared/collection/use-controllable'
import { createCrmContactsColumns } from './crm-contacts-columns'
import type {
  CrmContactsFieldContext,
  CrmContactsRow,
} from './crm-contacts-fields'
import { resolveCrmContactsLabels } from './crm-contacts-labels'
import { crmContactsVariants } from './crm-contacts-options'
import { renderCrmContactsListRow } from './crm-contacts-records'
import { createCrmContactsSelectionActions } from './crm-contacts-selection-actions'
import { CrmContactsSkeleton } from './crm-contacts-skeleton'
import { CrmContactsToolbar } from './crm-contacts-toolbar'
import type {
  CrmContactsArchived,
  CrmContactsLeadStatus,
  CrmContactsMode,
  CrmContactsOption,
  CrmContactsProps,
  CrmContactsSort,
  CrmContactsVariant,
} from './types'

export {
  crmContactsModes,
  crmContactsSorts,
  crmContactsVariants,
} from './crm-contacts-options'

const noOptions: CrmContactsOption[] = []
const noIds: string[] = []

/** The contacts of a workspace as Pessoas or Empresas, shown as a Lista or a Tabela, with search, sort, filters, saved views, selection with archive actions and pagination. Composes the shared data collection, `CollectionPagination`, `ActionBar`, the view settings sections and the text, select and tags properties. Controlled: it never filters, sorts or pages `records`; the app sends each change to its server and passes the page back. `variant` is always controlled. */
export function CrmContacts(props: Readonly<CrmContactsProps>) {
  const {
    archivedFilter: archivedFilterProp,
    className,
    counts,
    error,
    filtered = false,
    labels: labelsProp,
    leadFilter: leadFilterProp,
    mode: modeProp,
    onArchivedFilterChange,
    onBulkArchive,
    onBulkUnarchive,
    onCreate,
    onLeadFilterChange,
    onModeChange,
    onOpen,
    onPageChange,
    onRetry,
    onSavedViewCreate,
    onSavedViewDelete,
    onSavedViewDuplicate,
    onSavedViewRename,
    onSavedViewSelect,
    onSavedViewUpdate,
    onSavePreference,
    onSearchChange,
    onSelectedIdsChange,
    onSortChange,
    onTagFilterChange,
    onVariantChange,
    page: pageProp,
    pageCount,
    pageSize,
    pending,
    records,
    savedViewId,
    savedViewModified,
    savedViews,
    savedViewsLoading,
    savedViewsPending,
    search: searchProp,
    selectedIds: selectedIdsProp,
    sort: sortProp,
    tagFilter: tagFilterProp,
    tags = noOptions,
    tagsLoading = false,
    total,
    variant,
  } = props
  const sectors =
    (props.variant === 'companies' ? props.sectors : undefined) ?? noOptions
  const onBulkSectorChange =
    props.variant === 'companies' ? props.onBulkSectorChange : undefined

  const labels = useMemo(
    () => resolveCrmContactsLabels(labelsProp),
    [labelsProp],
  )
  const variantLabels = labels[variant]
  const [mode, setMode] = useControllable<CrmContactsMode>(
    modeProp,
    'list',
    onModeChange,
  )
  const [search, setSearch] = useControllable(searchProp, '', onSearchChange)
  const [sort, setSort] = useControllable<CrmContactsSort>(
    sortProp,
    'name_asc',
    onSortChange,
  )
  const [archivedFilter, setArchivedFilter] =
    useControllable<CrmContactsArchived | null>(
      archivedFilterProp,
      null,
      onArchivedFilterChange,
    )
  const [leadFilter, setLeadFilter] =
    useControllable<CrmContactsLeadStatus | null>(
      leadFilterProp,
      null,
      onLeadFilterChange,
    )
  const [tagFilter, setTagFilter] = useControllable<string[]>(
    tagFilterProp,
    noIds,
    onTagFilterChange,
  )
  const [selectedIds, setSelectedIds] = useControllable<string[]>(
    selectedIdsProp,
    noIds,
    onSelectedIdsChange,
  )
  const [page, setPage] = useControllable(pageProp, 1, onPageChange)

  const openRecord = useStableHandler(onOpen)

  const context = useMemo<CrmContactsFieldContext>(
    () => ({ labels, onOpen: openRecord, sectors, tags, variant }),
    [labels, openRecord, sectors, tags, variant],
  )

  const selectable = Boolean(
    selectedIdsProp ||
      onSelectedIdsChange ||
      onBulkArchive ||
      onBulkUnarchive ||
      onBulkSectorChange,
  )

  const collection = useMemo<DataCollectionDefinition<CrmContactsRow>>(
    () => ({
      getKey: (item) => item.id,
      getLabel: (item) => item.name,
      groupings: [],
      records,
    }),
    [records],
  )

  const columns = useMemo(
    () => createCrmContactsColumns(context, selectable),
    [context, selectable],
  )
  const rowSelection = useMemo(
    () => Object.fromEntries(selectedIds.map((id) => [id, true as const])),
    [selectedIds],
  )
  const { table } = useDataTable<CrmContactsRow>({
    columns,
    data: records,
    enableRowSelection: selectable,
    getRowId: (item) => item.id,
    onRowSelectionChange: (selection) =>
      setSelectedIds(Object.keys(selection).filter((id) => selection[id])),
    rowSelection,
  })

  const isReloading = isDataCollectionReloading(pending, records.length)

  const loadState = dataCollectionLoadState({
    error,
    labels: { ...labels, ...variantLabels },
    onRetry,
    pending: pending && !isReloading,
    skeleton: (
      <CrmContactsSkeleton label={variantLabels.loading} variant={variant} />
    ),
  })

  const changeVariant = (next: CrmContactsVariant) => {
    if (next !== variant && selectedIds.length > 0) setSelectedIds([])
    onVariantChange?.(next)
  }

  const hasRecords = total === undefined ? records.length > 0 : total > 0

  return (
    <DataCollectionFrame
      className={className}
      data-block="crm"
      data-variant={variant}
      title={variantLabels.title}
      toolbar={
        <CrmContactsToolbar
          archivedFilter={archivedFilter}
          labels={labels}
          leadFilter={leadFilter}
          left={
            onVariantChange ? (
              <DataCollectionViewSwitcher<CrmContactsVariant>
                counts={counts}
                label={labels.viewList}
                modified={savedViewModified}
                onSavedViewCreate={onSavedViewCreate}
                onSavedViewDelete={onSavedViewDelete}
                onSavedViewDuplicate={onSavedViewDuplicate}
                onSavedViewRename={onSavedViewRename}
                onSavedViewSelect={onSavedViewSelect}
                onSavedViewUpdate={onSavedViewUpdate}
                onViewChange={changeVariant}
                savedViewId={savedViewId}
                savedViewLabels={labels.savedViews}
                savedViews={savedViews}
                savedViewsLoading={savedViewsLoading}
                savedViewsPending={savedViewsPending}
                view={variant}
                viewCountName={labels.viewCountName}
                viewLabels={{
                  companies: labels.companies.title,
                  people: labels.people.title,
                }}
                views={crmContactsVariants}
              />
            ) : undefined
          }
          loading={Boolean(loadState)}
          mode={mode}
          onArchivedFilterChange={
            onArchivedFilterChange ? setArchivedFilter : undefined
          }
          onCreate={onCreate}
          onLeadFilterChange={onLeadFilterChange ? setLeadFilter : undefined}
          onModeChange={setMode}
          onSavePreference={onSavePreference}
          onSearchChange={onSearchChange ? setSearch : undefined}
          onSortChange={onSortChange ? setSort : undefined}
          onTagFilterChange={setTagFilter}
          search={search}
          sort={sort}
          tagFilter={tagFilter}
          tags={tags}
          tagsLoading={tagsLoading}
          variant={variant}
        />
      }
    >
      {loadState ?? (
        <DataCollectionReloading
          label={variantLabels.loading}
          reloading={isReloading}
        >
          <DataCollection<CrmContactsRow>
            collection={collection}
            emptyMessage={
              filtered ? variantLabels.noResult : variantLabels.empty
            }
            footer={
              pageCount !== undefined && hasRecords ? (
                <CollectionPagination
                  buttonLabels={labels.paginationButtons}
                  formatRange={labels.pageRange}
                  label={variantLabels.pagination}
                  onPageChange={setPage}
                  page={page}
                  pageCount={pageCount}
                  pageSize={pageSize}
                  total={total}
                />
              ) : undefined
            }
            getRowOpenLabel={(item) => labels.openRecord(item.name)}
            label={variantLabels.title}
            mode={mode}
            onOpen={openRecord ? (item) => openRecord(item.id) : undefined}
            renderListRecord={renderCrmContactsListRow(context)}
            selectionActions={
              selectable
                ? ({ clearSelection, selectedCount, selectedRows }) => (
                    <ActionBar
                      actions={disableWhileReloading(
                        createCrmContactsSelectionActions({
                          labels,
                          onBulkArchive,
                          onBulkSectorChange,
                          onBulkUnarchive,
                          onDone: clearSelection,
                          sectors,
                          selectedRows,
                        }),
                        isReloading,
                      )}
                      clearSelectionLabel={labels.clearSelection}
                      formatSelection={labels.selectedCount}
                      label={variantLabels.selectionActions}
                      onClearSelection={clearSelection}
                      selectedCount={selectedCount}
                      selectedRows={selectedRows}
                    />
                  )
                : undefined
            }
            table={table}
          />
        </DataCollectionReloading>
      )}
    </DataCollectionFrame>
  )
}
