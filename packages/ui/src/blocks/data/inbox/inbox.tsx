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
  DataCollectionReloading,
  dataCollectionLoadState,
  disableWhileReloading,
  isDataCollectionReloading,
} from '../shared/collection/data-collection-load-state'
import { DataCollectionSettingsToolbar } from '../shared/collection/data-collection-settings-toolbar'
import { DataCollectionViewSwitcher } from '../shared/collection/data-collection-view-switcher'
import {
  useControllable,
  useStableHandler,
} from '../shared/collection/use-controllable'
import { createInboxColumns } from './inbox-columns'
import { type InboxFieldContext, opensEntry } from './inbox-fields'
import { InboxFooter } from './inbox-footer'
import {
  inboxCategories,
  inboxCategoryIcons,
  inboxKindsOf,
} from './inbox-options'
import { createInboxSelectionActions } from './inbox-selection-actions'
import { InboxSettings } from './inbox-settings'
import { InboxSkeleton } from './inbox-skeleton'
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

const viewIcons = Object.fromEntries(
  Object.entries(inboxCategoryIcons).map(([view, Icon]) => [
    view,
    <Icon aria-hidden="true" className="size-4" key={view} />,
  ]),
) as Record<InboxView, ReactNode>

/** A notification inbox as a table: the entries by category and kind, with read state, received time and due date, filters, sort, selection with Marcar como lida and cursor pages. Composes the shared data table, `ActionBar`, `CollectionPagination`, the view settings sections and `Tooltip`. Controlled: it never fetches, filters or marks entries; the app passes the page and sends each change to its server. */
export function Inbox({
  categories: categoriesProp,
  category: categoryProp,
  className,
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
  originColors,
  page: pageProp,
  pageCount,
  pageSize,
  pending,
  readFilter: readFilterProp,
  receivedFilter: receivedFilterProp,
  selectedIds: selectedIdsProp,
  sort: sortProp,
  total,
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
  const clearFilters = () => {
    setReadFilter(null)
    setKindFilter(null)
    setReceivedFilter(null)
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

  const context = useMemo<InboxFieldContext>(
    () => ({ labels, onOpen: open, onReadChange: changeRead, originColors }),
    [changeRead, labels, open, originColors],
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
  const columns = useMemo(() => createInboxColumns(context), [context])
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

  const loadState = dataCollectionLoadState({
    error,
    labels,
    onRetry,
    pending: pending && !isReloading,
    skeleton: <InboxSkeleton label={labels.loading} />,
  })
  const filtered = filteredProp ?? (category !== null || activeFilterCount > 0)

  return (
    <DataCollectionFrame
      className={className}
      data-block="inbox"
      data-category={category ?? 'all'}
      title={labels.title}
      toolbar={
        <DataCollectionSettingsToolbar
          activeFilterCount={activeFilterCount}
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
          loading={Boolean(loadState)}
          onClearFilters={clearFilters}
        >
          <InboxSettings
            category={category}
            kindFilter={kindFilter}
            labels={labels}
            onKindFilterChange={setKindFilter}
            onReadFilterChange={setReadFilter}
            onReceivedFilterChange={setReceivedFilter}
            onSortChange={setSort}
            readFilter={readFilter}
            receivedFilter={receivedFilter}
            sort={sort}
          />
        </DataCollectionSettingsToolbar>
      }
    >
      {loadState ?? (
        <DataCollectionReloading label={labels.loading} reloading={isReloading}>
          <DataCollection<InboxEntry>
            collection={collection}
            emptyMessage={filtered ? labels.emptyFiltered : labels.empty}
            footer={
              <InboxFooter
                labels={labels}
                markError={markError}
                onPageChange={setPage}
                page={page}
                pageCount={entries.length > 0 ? pageCount : undefined}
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
        </DataCollectionReloading>
      )}
    </DataCollectionFrame>
  )
}
