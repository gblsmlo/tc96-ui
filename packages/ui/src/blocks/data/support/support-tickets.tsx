'use client'

import type { PaginationState } from '@tanstack/react-table'
import { ActionBar } from '@tc96/ui/patterns/action-bar/components/action-bar'
import { DataGridPagination } from '@tc96/ui/patterns/data-grid/components/data-grid-pagination'
import { DataTable } from '@tc96/ui/patterns/data-table/data-table'
import { useDataTable } from '@tc96/ui/patterns/data-table/use-data-table'
import {
  CollectionToolbarDescription,
  CollectionToolbarHeading,
  CollectionToolbarTitle,
} from '@tc96/ui/patterns/toolbar/components/collection-toolbar-heading'
import { useCallback, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { TableFrame } from '../shared/table/table-frame'
import { tableLoadState } from '../shared/table/table-load-state'
import {
  sortFromSorting,
  sortingFromSort,
  visibilityFromState,
} from '../shared/table/table-state'
import { TableToolbar } from '../shared/table/table-toolbar'
import { TableViewSwitcher } from '../shared/table/table-view-switcher'
import { createSupportTicketsColumns } from './support-tickets-columns'
import { resolveSupportTicketsLabels } from './support-tickets-labels'
import { createSupportTicketsSelectionActions } from './support-tickets-selection-actions'
import { SupportTicketsSkeleton } from './support-tickets-skeleton'
import { SupportTicketsToolbar } from './support-tickets-toolbar'
import type {
  SupportQueue,
  SupportStatus,
  SupportTicket,
  SupportTicketsProps,
} from './types'

export const defaultSupportPageSizeOptions: readonly number[] = [10, 20, 50]

const noOwners: NonNullable<SupportTicketsProps['owners']> = []

function useControllable<TValue>(
  controlled: TValue | undefined,
  initial: TValue,
  onChange: ((value: TValue) => void) | undefined,
): [TValue, (value: TValue) => void] {
  const [local, setLocal] = useState(initial)
  const value = controlled === undefined ? local : controlled
  const setValue = useCallback(
    (next: TValue) => {
      setLocal(next)
      onChange?.(next)
    },
    [onChange],
  )
  return [value, setValue]
}

/**
 * A support ticket queue on the collection Data Table (a semantic `<table>`):
 * ticket title with code and opening time,
 * requester, queue, priority, SLA and status, with the pattern's `ActionBar`
 * floating over the table while tickets are selected, to assign an owner or
 * move them, and a footer with the rows per page selector. Reach for it on a
 * help desk or operations screen where people triage a queue of items with
 * deadlines.
 *
 * It is a section, not a page: it renders no `main` landmark. The toolbar is
 * one `CollectionToolbar`.
 */
export function SupportTickets({
  activeViewId,
  className,
  columnVisibility,
  density = 'medium',
  error,
  labels: labelsProp,
  locale,
  onAssignOwner,
  onColumnVisibilityChange,
  onCreate,
  onDensityChange,
  onExport,
  onPageSizeChange,
  onQueueChange,
  onRetry,
  onRowAction,
  onSaveView,
  onSearchChange,
  onSelectedIdsChange,
  onSortChange,
  onStatusChange,
  onStatusUpdate,
  onViewChange,
  onViewCreate,
  owners = noOwners,
  pageSize: pageSizeProp,
  pageSizeOptions = defaultSupportPageSizeOptions,
  pending,
  queue: queueProp,
  rowActions,
  search,
  selectedIds,
  sort,
  status: statusProp,
  tickets,
  views,
}: Readonly<SupportTicketsProps>) {
  const labels = useMemo(
    () => resolveSupportTicketsLabels(labelsProp),
    [labelsProp],
  )
  const rowActionRef = useRef(onRowAction)
  useLayoutEffect(() => {
    rowActionRef.current = onRowAction
  })
  const handleRowAction = useCallback(
    (actionId: string, ticketId: string) =>
      rowActionRef.current?.(actionId, ticketId),
    [],
  )
  const hasRowMenu = Boolean(onRowAction)
  const columns = useMemo(
    () =>
      createSupportTicketsColumns({
        labels,
        onRowAction: hasRowMenu ? handleRowAction : undefined,
        rowActions,
      }),
    [handleRowAction, hasRowMenu, labels, rowActions],
  )

  const [queue, setQueue] = useControllable<SupportQueue | null>(
    queueProp,
    null,
    onQueueChange,
  )
  const [status, setStatus] = useControllable<SupportStatus | null>(
    statusProp,
    null,
    onStatusChange,
  )
  const [pageSize, setPageSize] = useControllable(
    pageSizeProp,
    pageSizeOptions[0] ?? 10,
    onPageSizeChange,
  )
  const [pageIndex, setPageIndex] = useState(0)
  const pagination = useMemo<PaginationState>(
    () => ({ pageIndex, pageSize }),
    [pageIndex, pageSize],
  )
  const columnFilters = useMemo(
    () => [
      ...(queue ? [{ id: 'queue', value: queue }] : []),
      ...(status ? [{ id: 'status', value: status }] : []),
    ],
    [queue, status],
  )
  const controlledSorting = useMemo(
    () => (sort === undefined ? undefined : sortingFromSort(sort)),
    [sort],
  )
  const controlledSelection = useMemo(
    () =>
      selectedIds === undefined
        ? undefined
        : Object.fromEntries(selectedIds.map((id) => [id, true as const])),
    [selectedIds],
  )

  const { table } = useDataTable<SupportTicket>({
    columnFilters,
    columns,
    columnVisibility,
    data: tickets,
    density,
    enablePagination: true,
    enableRowSelection: true,
    enableSorting: true,
    getRowId: (ticket) => ticket.id,
    globalFilter: search,
    onColumnFiltersChange: (filters) => {
      const find = (id: string) =>
        filters.find((filter) => filter.id === id)?.value
      setQueue((find('queue') as SupportQueue | undefined) ?? null)
      setStatus((find('status') as SupportStatus | undefined) ?? null)
      setPageIndex(0)
    },
    onColumnVisibilityChange: onColumnVisibilityChange
      ? (visibility) =>
          onColumnVisibilityChange(visibilityFromState(visibility))
      : undefined,
    onDensityChange: onDensityChange
      ? (next) => onDensityChange(next)
      : undefined,
    onGlobalFilterChange: onSearchChange
      ? (value) => onSearchChange(String(value ?? ''))
      : undefined,
    onPaginationChange: (next) => {
      if (next.pageSize !== pageSize) {
        setPageSize(next.pageSize)
        setPageIndex(0)
        return
      }
      setPageIndex(next.pageIndex)
    },
    onRowSelectionChange: onSelectedIdsChange
      ? (selection) =>
          onSelectedIdsChange(
            Object.keys(selection).filter((id) => selection[id]),
          )
      : undefined,
    onSortingChange: onSortChange
      ? (sorting) => onSortChange(sortFromSorting(sorting))
      : undefined,
    pagination,
    rowSelection: controlledSelection,
    sorting: controlledSorting,
  })

  const loadState = tableLoadState({
    error,
    labels,
    onRetry,
    pending,
    skeleton: <SupportTicketsSkeleton label={labels.loading} />,
  })

  const visibleTickets = table
    .getFilteredRowModel()
    .rows.map((row) => row.original)
  const description = labels.summary(
    visibleTickets.length,
    visibleTickets.filter((ticket) => ticket.ownerId === null).length,
    visibleTickets.filter(
      (ticket) =>
        ticket.sla.tone === 'breached' || ticket.sla.tone === 'warning',
    ).length,
  )
  const selectionActions = useMemo(
    () =>
      createSupportTicketsSelectionActions({
        labels,
        onAssignOwner,
        onStatusUpdate,
        owners,
      }),
    [labels, onAssignOwner, onStatusUpdate, owners],
  )

  const changeQueue = (next: SupportQueue | null) => {
    setQueue(next)
    setPageIndex(0)
  }
  const changeStatus = (next: SupportStatus | null) => {
    setStatus(next)
    setPageIndex(0)
  }

  const toolbarLeft = views?.length ? (
    <TableViewSwitcher
      activeViewId={activeViewId}
      labels={labels}
      locale={locale}
      onViewChange={onViewChange}
      onViewCreate={onViewCreate}
      views={views}
    />
  ) : (
    <CollectionToolbarHeading>
      <CollectionToolbarTitle>{labels.title}</CollectionToolbarTitle>
      <CollectionToolbarDescription>
        {loadState ? undefined : description}
      </CollectionToolbarDescription>
    </CollectionToolbarHeading>
  )

  return (
    <TableFrame
      className={className}
      data-block="support"
      title={labels.title}
      toolbar={
        loadState ? (
          <TableToolbar aria-label={labels.toolbar} left={toolbarLeft} />
        ) : (
          <SupportTicketsToolbar
            labels={labels}
            left={toolbarLeft}
            onCreate={onCreate}
            onExport={onExport}
            onQueueChange={changeQueue}
            onSaveView={onSaveView}
            onStatusChange={changeStatus}
            queue={queue}
            status={status}
            table={table}
          />
        )
      }
    >
      {loadState ?? (
        <>
          <DataTable
            aria-label={labels.title}
            emptyMessage={labels.empty}
            selectionActions={({
              clearSelection,
              selectedCount,
              selectedRows,
            }) => (
              <ActionBar
                actions={selectionActions}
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
          <DataGridPagination
            pageSizeLabel={labels.rowsPerPage}
            pageSizeOptions={pageSizeOptions}
            table={table}
          />
        </>
      )}
    </TableFrame>
  )
}
