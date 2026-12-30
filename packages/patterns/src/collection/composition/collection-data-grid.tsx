'use client'

import type { RowData } from '@tanstack/react-table'
import {
  DataGrid,
  type DataGridProps,
} from '../../data-grid/components/data-grid'
import type { DataGridTable } from '../../data-grid/lib/data-grid-features'
import {
  type UseDataTableOptions,
  useDataTable,
} from '../../data-table/use-data-table'

export type CollectionDataGridProps<TRecord extends RowData> = Omit<
  DataGridProps<TRecord>,
  'table'
> & {
  /** What the table engine is built from: the same as the table's, because both hooks register the same features. */
  engine: UseDataTableOptions<TRecord>
}

export function CollectionDataGrid<TRecord extends RowData>({
  engine,
  ...props
}: CollectionDataGridProps<TRecord>) {
  const { table } = useDataTable<TRecord>(engine)
  return (
    <DataGrid<TRecord>
      {...props}
      table={table as unknown as DataGridTable<TRecord>}
    />
  )
}
