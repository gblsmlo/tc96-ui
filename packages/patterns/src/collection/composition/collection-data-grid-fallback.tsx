'use client'

import type { RowData } from '@tanstack/react-table'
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
import type { DataGridTable } from '../../data-grid/lib/data-grid-features'
import { resolveDensity } from '../../data-grid/lib/density'
import {
  createSkeletonRowIds,
  DEFAULT_LOADING_ROW_COUNT,
  selfPaginatedPageSize,
} from '../../data-grid/lib/skeleton'

import {
  type UseDataTableOptions,
  useDataTable,
} from '../../data-table/use-data-table'

export type FallbackDataGridProps<TRecord extends RowData> = Pick<
  DataGridProps<TRecord>,
  | 'className'
  | 'density'
  | 'fillColumn'
  | 'loadingAnatomy'
  | 'loadingCount'
  | 'loadingLabel'
  | 'maxHeight'
> &
  (
    | { readonly engine: UseDataTableOptions<TRecord> }
    | { readonly table: DataGridTable<TRecord> }
  )

interface DataGridFallbackProps<TRecord extends RowData> {
  readonly datagrid: FallbackDataGridProps<TRecord> | undefined
  readonly label: string
}

/** The loading data grid: its header and skeleton rows, through the frames it shares with the grid. */
export function DataGridFallback<TRecord extends RowData>({
  datagrid,
  label,
}: DataGridFallbackProps<TRecord>) {
  if (datagrid !== undefined && 'engine' in datagrid)
    return (
      <EngineDataGridFallback
        datagrid={datagrid}
        engine={datagrid.engine}
        label={label}
      />
    )
  return (
    <DataGridSkeleton
      datagrid={datagrid}
      label={label}
      table={datagrid?.table}
    />
  )
}

function EngineDataGridFallback<TRecord extends RowData>({
  engine,
  ...props
}: DataGridFallbackProps<TRecord> & {
  readonly engine: UseDataTableOptions<TRecord>
}) {
  const { table } = useDataTable<TRecord>(engine)
  return (
    <DataGridSkeleton
      {...props}
      table={table as unknown as DataGridTable<TRecord>}
    />
  )
}

function DataGridSkeleton<TRecord extends RowData>({
  datagrid,
  label,
  table,
}: DataGridFallbackProps<TRecord> & {
  readonly table: DataGridTable<TRecord> | undefined
}) {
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
