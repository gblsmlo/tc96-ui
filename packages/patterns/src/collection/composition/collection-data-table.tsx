'use client'

import type { RowData } from '@tanstack/react-table'
import { DataTable, type DataTableProps } from '../../data-table/data-table'
import {
  type UseDataTableOptions,
  useDataTable,
} from '../../data-table/use-data-table'

export type CollectionDataTableProps<TRecord extends RowData> = Omit<
  DataTableProps<TRecord>,
  'table'
> & {
  /** What the table engine is built from. The engine downloads with this layout, never with the screen. */
  engine: UseDataTableOptions<TRecord>
}

export function CollectionDataTable<TRecord extends RowData>({
  engine,
  ...props
}: CollectionDataTableProps<TRecord>) {
  const { table } = useDataTable<TRecord>(engine)
  return <DataTable<TRecord> {...props} table={table} />
}
