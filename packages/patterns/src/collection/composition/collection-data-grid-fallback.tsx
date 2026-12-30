'use client'

import { type RowData } from '@tanstack/react-table'
import type { DataGridProps } from '../../data-grid/components/data-grid'
import { DataGridColumnHeaderLabel } from '../../data-grid/components/data-grid-column-header-label'
import {
  DataGridBodyFrame,
  DataGridFrame,
} from '../../data-grid/components/data-grid-frame'
import { DataGridHeaderRows } from '../../data-grid/components/data-grid-header-rows'
import { DataGridSkeletonRows } from '../../data-grid/components/data-grid-skeleton-rows'
import {
  buildColumnLayouts,
  gridMinWidthOf,
} from '../../data-grid/lib/column-layout'
import { resolveColumnSizing } from '../../data-grid/lib/columns'
import { resolveDensity } from '../../data-grid/lib/density'
import {
  createSkeletonRowIds,
  DEFAULT_LOADING_ROW_COUNT,
  selfPaginatedPageSize,
} from '../../data-grid/lib/skeleton'

export type FallbackDataGridProps<TRecord extends RowData> = Pick<
  DataGridProps<TRecord>,
  | 'className'
  | 'density'
  | 'fillColumn'
  | 'loadingAnatomy'
  | 'loadingCount'
  | 'loadingLabel'
  | 'maxHeight'
  | 'table'
>

/** The loading data grid: its header and skeleton rows, through the frames it shares with the grid. */
export function DataGridFallback<TRecord extends RowData>({
  datagrid,
  label,
}: Readonly<{
  datagrid: FallbackDataGridProps<TRecord> | undefined
  label: string
}>) {
  const table = datagrid?.table
  const columns = table?.getVisibleLeafColumns() ?? []
  const sizing = resolveColumnSizing(
    columns,
    datagrid?.fillColumn,
    Object.keys(table?.store.state.columnSizing ?? {}),
  )
  const columnLayouts = buildColumnLayouts(columns, sizing)

  return (
    <DataGridFrame
      fill={Boolean(sizing.fillColumnId) || sizing.growColumnIds.size > 0}
      rootProps={{
        className: datagrid?.className,
        'data-layout': 'datagrid',
        'data-slot': 'collection-layout-fallback',
      }}
      viewportProps={{
        'aria-busy': true,
        'aria-colcount': columns.length,
        role: 'grid',
        style: { maxHeight: datagrid?.maxHeight },
      }}
    >
      {table ? (
        <>
          <DataGridHeaderRows
            columnLayouts={columnLayouts}
            sizing={sizing}
            renderHeader={(header) => (
              <DataGridColumnHeaderLabel header={header} />
            )}
            table={table}
          />
          <DataGridBodyFrame
            style={{ minWidth: gridMinWidthOf(columns, sizing) }}
          >
            <DataGridSkeletonRows
              columnLayouts={columnLayouts}
              columns={columns}
              density={resolveDensity(table, datagrid?.density)}
              headerRowCount={table.getHeaderGroups().length}
              label={label}
              rowIds={createSkeletonRowIds(
                datagrid?.loadingCount ??
                  selfPaginatedPageSize(table) ??
                  DEFAULT_LOADING_ROW_COUNT,
              )}
              {...(datagrid?.loadingAnatomy
                ? { anatomy: datagrid.loadingAnatomy }
                : {})}
            />
          </DataGridBodyFrame>
        </>
      ) : null}
    </DataGridFrame>
  )
}
