'use client'

import { DataGridPagination } from '@tc96/ui/patterns/data-grid/components/data-grid-pagination'
import { DataTable } from '@tc96/ui/patterns/data-table/data-table'
import {
  type UseDataTableOptions,
  useDataTable,
} from '@tc96/ui/patterns/data-table/use-data-table'
import {
  CollectionToolbarDescription,
  CollectionToolbarHeading,
  CollectionToolbarTitle,
} from '@tc96/ui/patterns/toolbar/components/collection-toolbar-heading'
import { useCallback, useLayoutEffect, useMemo, useRef } from 'react'
import {
  createTableFormatter,
  defaultTableCurrency,
  defaultTableLocale,
} from '../shared/table/format'
import { TableFrame } from '../shared/table/table-frame'
import { tableLoadState } from '../shared/table/table-load-state'
import { TableToolbar } from '../shared/table/table-toolbar'
import {
  applyDraft,
  createPriceFormat,
  draftCount,
  parseStock,
} from './edit-values'
import type { InventoryRow } from './inventory-cells'
import { createInventoryColumns } from './inventory-columns'
import { InventoryFooter } from './inventory-footer'
import { InventorySkeleton } from './inventory-skeleton'
import { InventoryToolbar } from './inventory-toolbar'
import { resolveInventoryLabels } from './labels'
import type {
  InventoryDrafts,
  InventoryEditableField,
  InventoryProps,
} from './types'

type CellValueChange = Parameters<
  NonNullable<UseDataTableOptions<InventoryRow>['onCellValueChange']>
>[0]

const noDrafts: InventoryDrafts = {}

/** The product inventory on the collection Data Table (a semantic table with pagination). Editable price and stock with validation per cell, low stock warning, status, visibility switch, row menu and a save bar. A section, not a page. Controlled: the app owns the unsaved edits as `drafts`; it never saves, fetches or filters `products`. */
export function Inventory({
  cellErrors,
  className,
  currency = defaultTableCurrency,
  drafts = noDrafts,
  error,
  labels: labelsProp,
  locale = defaultTableLocale,
  lowStockThreshold = 10,
  onAdd,
  onDiscard,
  onDraftsChange,
  onRetry,
  onRowAction,
  onSave,
  onVisibleChange,
  pageSize = 10,
  pending,
  products,
  rowActions,
  saving = false,
}: Readonly<InventoryProps>) {
  const labels = useMemo(() => resolveInventoryLabels(labelsProp), [labelsProp])
  const formatter = useMemo(
    () => createTableFormatter({ currency, locale }),
    [currency, locale],
  )
  const priceFormat = useMemo(() => createPriceFormat(locale), [locale])
  const handlersRef = useRef({ onRowAction, onVisibleChange })
  useLayoutEffect(() => {
    handlersRef.current = { onRowAction, onVisibleChange }
  })
  const handleRowAction = useCallback(
    (actionId: string, productId: string) =>
      handlersRef.current.onRowAction?.(actionId, productId),
    [],
  )
  const handleVisibleChange = useCallback(
    (productId: string, visible: boolean) =>
      handlersRef.current.onVisibleChange?.(productId, visible),
    [],
  )
  const hasRowMenu = Boolean(onRowAction)
  const hasVisibleChange = Boolean(onVisibleChange)
  const editable = Boolean(onDraftsChange)

  const columns = useMemo(
    () =>
      createInventoryColumns({
        cellErrors,
        editable,
        formatter,
        labels,
        lowStockThreshold,
        onRowAction: hasRowMenu ? handleRowAction : undefined,
        onVisibleChange: hasVisibleChange ? handleVisibleChange : undefined,
        priceFormat,
        rowActions,
      }),
    [
      cellErrors,
      editable,
      formatter,
      handleRowAction,
      handleVisibleChange,
      hasRowMenu,
      hasVisibleChange,
      labels,
      lowStockThreshold,
      priceFormat,
      rowActions,
    ],
  )

  const rows = useMemo<InventoryRow[]>(
    () =>
      products.map((product) => ({
        ...product,
        ...drafts[product.id],
        saved: product,
      })),
    [drafts, products],
  )

  const handleCellValueChange = ({
    columnId,
    rowId,
    value,
  }: CellValueChange) => {
    const product = products.find((item) => item.id === rowId)
    if (!(product && onDraftsChange)) return
    const field = columnId as InventoryEditableField
    const parsed =
      field === 'price' ? priceFormat.parse(value) : parseStock(value)
    if (parsed === null) return
    onDraftsChange(applyDraft(drafts, product, field, parsed))
  }

  const { table } = useDataTable<InventoryRow>({
    columns,
    data: rows,
    density: 'medium',
    enablePagination: true,
    getRowId: (product) => product.id,
    onCellValueChange: editable ? handleCellValueChange : undefined,
    pageSize,
    tableOptions: { autoResetPageIndex: false },
  })

  const loadState = tableLoadState({
    error,
    labels,
    onRetry,
    pending,
    skeleton: <InventorySkeleton label={labels.loading} />,
  })

  const count = draftCount(drafts)
  const hasFooter = editable && Boolean(onSave || onDiscard)

  return (
    <TableFrame
      className={className}
      data-block="inventory"
      title={labels.title}
      toolbar={
        loadState ? (
          <TableToolbar
            aria-label={labels.toolbar}
            left={
              <CollectionToolbarHeading>
                <CollectionToolbarTitle>{labels.title}</CollectionToolbarTitle>
                <CollectionToolbarDescription>
                  {labels.description}
                </CollectionToolbarDescription>
              </CollectionToolbarHeading>
            }
          />
        ) : (
          <InventoryToolbar labels={labels} onAdd={onAdd} table={table} />
        )
      }
    >
      {loadState ?? (
        <>
          <DataTable
            aria-label={labels.title}
            emptyMessage={labels.empty}
            table={table}
          />
          <DataGridPagination table={table} />
          {hasFooter ? (
            <InventoryFooter
              count={count}
              labels={labels}
              onDiscard={onDiscard}
              onSave={onSave ? () => onSave(drafts) : undefined}
              saving={saving}
            />
          ) : null}
        </>
      )}
    </TableFrame>
  )
}
