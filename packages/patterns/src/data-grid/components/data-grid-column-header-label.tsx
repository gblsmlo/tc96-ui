import { flexRender, type RowData } from '@tanstack/react-table'
import { cn } from '@tc96/utils'
import { HEADER_ALIGN } from '../lib/constants'
import type { DataGridHeader } from '../lib/data-grid-features'
import type { DataGridColumnMeta } from '../types'

export function DataGridColumnHeaderLabel<TData extends RowData>({
  header,
}: Readonly<{ header: DataGridHeader<TData> }>) {
  const meta = (header.column.columnDef.meta ?? {}) as DataGridColumnMeta

  return (
    <div
      className={cn(
        'flex min-w-0 flex-1 items-center px-1 font-medium',
        HEADER_ALIGN[meta.align ?? 'start'],
      )}
    >
      <span className="min-w-0 truncate has-data-[slot=collection-sort-header]:overflow-visible">
        {flexRender(header.column.columnDef.header, header.getContext())}
      </span>
    </div>
  )
}
