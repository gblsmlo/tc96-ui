'use client'

import { ActionBar } from '@tc96/ui/patterns/action-bar/components/action-bar'
import { useDataTable } from '@tc96/ui/patterns/data-table/use-data-table'
import { type ReactNode, useMemo } from 'react'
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
  useControllable,
  useStableHandler,
} from '../shared/collection/use-controllable'
import { createInboxColumns, inboxColumnSkeletons } from './inbox-columns'
import { type InboxFieldContext, opensEntry } from './inbox-fields'
import { InboxFooter } from './inbox-footer'
import {
  inboxCategories,
  inboxCategoryIcons,
  inboxDueToneClasses,
  inboxKindsOf,
} from './inbox-options'
import { createInboxSelectionActions } from './inbox-selection-actions'
import { InboxToolbar } from './inbox-toolbar'
import { resolveInboxLabels } from './labels'
import type {
  InboxCategory,
  InboxEntry,
  InboxKind,
  InboxProps,
  InboxReadFilter,
  InboxReceivedFilter,
  InboxSort,
} from './types'

export {
  inboxCategories,
  inboxKinds,
  inboxKindsByCategory,
  inboxSorts,
} from './inbox-options'

type InboxView = 'all' | InboxCategory

const noSelection: NonNullable<InboxProps['selectedIds']> = []

/** A notification inbox as a table: the entries by category and kind, with read state, received time and due date, filters, sort, selection with Marcar como lida and cursor pages. Composes the shared data table, `ActionBar`, `CollectionPagination`, the view settings menu and `Tooltip`. Controlled: it never fetches, filters or marks entries; the app passes the page and sends each change to its server. */
export function Inbox({
  categories: categoriesProp,
  category: categoryProp,
  className,
  columnSizes,
  dueToneClasses: dueToneClassesProp,
  icons: iconsProp,
  counts,
  entries,
  error,
  filtered: filteredProp,
  kindFilter: kindFilterProp,
  labels: labelsProp,
  markError = false,
  onCategoryChange,
  onKindFilterChange,
  onMarkRead,
  onOpen,
  onPageChange,
  onReadChange,
  onReadFilterChange,
  onReceivedFilterChange,
  onRetry,
  onSelectedIdsChange,
  onSortChange,
  page: pageProp,
  pageCount,
  pageSize,
  pending,
  readFilter: readFilterProp,
  receivedFilter: receivedFilterProp,
  selectedIds: selectedIdsProp,
  sort: sortProp,
  total,
  viewSettingsSchema,
}: Readonly<InboxProps>) {
  const labels = useMemo(() => resolveInboxLabels(labelsProp), [labelsProp])
  const categories = useMemo(
    () =>
      categoriesProp
        ? inboxCategories.filter((item) => categoriesProp.includes(item))
        : inboxCategories,
    [categoriesProp],
  )
  const [category, setCategory] = useControllable<InboxCategory | null>(
    categoryProp,
    null,
    onCategoryChange,
  )
  const [sort, setSort] = useControllable<InboxSort>(
    sortProp,
    'newest',
    onSortChange,
  )
  const [readFilter, setReadFilter] = useControllable<InboxReadFilter | null>(
    readFilterProp,
    null,
    onReadFilterChange,
  )
  const [kindFilter, setKindFilter] = useControllable<InboxKind | null>(
    kindFilterProp,
    null,
    onKindFilterChange,
  )
  const [receivedFilter, setReceivedFilter] =
    useControllable<InboxReceivedFilter | null>(
      receivedFilterProp,
      null,
      onReceivedFilterChange,
    )
  const [selectedIds, setSelectedIds] = useControllable<string[]>(
    selectedIdsProp,
    noSelection,
    onSelectedIdsChange,
  )
  const [page, setPage] = useControllable(pageProp, 1, onPageChange)
  const open = useStableHandler(onOpen)
  const changeRead = useStableHandler(onReadChange)

  const changeCategory = (next: InboxCategory | null) => {
    setCategory(next)
    if (kindFilter && !inboxKindsOf(next).includes(kindFilter))
      setKindFilter(null)
  }
  const activeFilterCount =
    (readFilter ? 1 : 0) + (kindFilter ? 1 : 0) + (receivedFilter ? 1 : 0)
  const views = useMemo<readonly InboxView[]>(
    () => ['all', ...categories],
    [categories],
  )
  const viewLabels = useMemo<Record<InboxView, string>>(
    () => ({ all: labels.allCategories, ...labels.categories }),
    [labels],
  )

  const icons = useMemo(
    () => ({ ...inboxCategoryIcons, ...iconsProp }),
    [iconsProp],
  )
  const viewIcons = useMemo(
    () =>
      Object.fromEntries(
        Object.entries(icons).map(([view, Icon]) => [
          view,
          <Icon aria-hidden="true" className="size-4" key={view} />,
        ]),
      ) as Record<InboxView, ReactNode>,
    [icons],
  )
  const dueToneClasses = useMemo(
    () => ({ ...inboxDueToneClasses, ...dueToneClassesProp }),
    [dueToneClassesProp],
  )
  const context = useMemo<InboxFieldContext>(
    () => ({
      dueToneClasses,
      icons,
      labels,
      onOpen: open,
      onReadChange: changeRead,
    }),
    [changeRead, dueToneClasses, icons, labels, open],
  )
  const collection = useMemo<DataCollectionDefinition<InboxEntry>>(
    () => ({
      getKey: (entry) => entry.id,
      getLabel: (entry) => entry.title,
      groupings: [],
      records: entries,
    }),
    [entries],
  )
  const columns = useMemo(
    () => createInboxColumns(context, columnSizes),
    [columnSizes, context],
  )
  const rowSelection = useMemo(
    () => Object.fromEntries(selectedIds.map((id) => [id, true as const])),
    [selectedIds],
  )
  const { table } = useDataTable<InboxEntry>({
    columns,
    data: entries,
    enableRowSelection: true,
    getRowId: (entry) => entry.id,
    onRowSelectionChange: (selection) =>
      setSelectedIds(Object.keys(selection).filter((id) => selection[id])),
    rowSelection,
  })

  const isReloading = isDataCollectionReloading(pending, entries.length)

  const loading = Boolean(pending && !isReloading)

  const loadState = dataCollectionErrorState({
    error: error && !loading,
    labels,
    onRetry,
  })
  const filtered = filteredProp ?? (category !== null || activeFilterCount > 0)

  return (
    <DataCollectionFrame
      className={className}
      data-block="inbox"
      data-category={category ?? 'all'}
      title={labels.title}
      toolbar={
        <InboxToolbar
          category={category}
          kindFilter={kindFilter}
          labels={labels}
          left={
            <DataCollectionViewSwitcher<InboxView>
              counts={counts}
              icons={viewIcons}
              label={labels.categoryList}
              onViewChange={(view) =>
                changeCategory(view === 'all' ? null : view)
              }
              view={category ?? 'all'}
              viewCountName={labels.viewCountName}
              viewLabels={viewLabels}
              views={views}
            />
          }
          onKindFilterChange={setKindFilter}
          onReadFilterChange={setReadFilter}
          onReceivedFilterChange={setReceivedFilter}
          onSortChange={setSort}
          readFilter={readFilter}
          receivedFilter={receivedFilter}
          sort={sort}
          viewSettingsSchema={viewSettingsSchema}
        />
      }
    >
      {loadState ?? (
        <DataCollection<InboxEntry>
          loading={pending}
          loadingAnatomy={dataCollectionTableLoadingAnatomy(
            table,
            inboxColumnSkeletons,
          )}
          loadingLabel={labels.loading}
          collection={collection}
          emptyMessage={filtered ? labels.emptyFiltered : labels.empty}
          footer={
            <InboxFooter
              labels={labels}
              loading={loading}
              markError={markError}
              onPageChange={setPage}
              page={page}
              pageCount={entries.length > 0 || loading ? pageCount : undefined}
              pageSize={pageSize}
              total={total}
            />
          }
          getRowCanOpen={opensEntry}
          getRowOpenLabel={(entry) => labels.openEntry(entry.title)}
          label={labels.title}
          mode="table"
          onOpen={open ? (entry) => open(entry.id) : undefined}
          selectionActions={({
            clearSelection,
            selectedCount,
            selectedRows,
          }) => (
            <ActionBar
              actions={disableWhileReloading(
                createInboxSelectionActions({
                  clearSelection,
                  labels,
                  onMarkRead,
                  onOpen: open,
                  selectedRows,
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
          )}
          table={table}
        />
      )}
    </DataCollectionFrame>
  )
}
