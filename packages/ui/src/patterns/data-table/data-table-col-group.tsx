import {
  isGrowColumn,
  minWidthOf,
  type WidthColumn,
} from '../collection/shared/lib/column-width'

export const NON_LABEL_COLUMN_IDS: readonly string[] = [
  'select',
  'actions',
  'drag',
]

export const FIXED_TABLE_CLASS =
  'table-fixed [&_td]:overflow-hidden [&_td]:text-ellipsis [&_th]:overflow-hidden'

export const tableMinWidthOf = (
  columns: readonly WidthColumn[],
  resizedColumnIds: readonly string[] = [],
) => minWidthOf(columns, (column) => isGrowColumn(column, resizedColumnIds))

export function DataTableColGroup({
  columns,
  resizedColumnIds = [],
}: Readonly<{
  columns: readonly WidthColumn[]
  resizedColumnIds?: readonly string[]
}>) {
  return (
    <colgroup>
      {columns.map((column) => (
        <col
          key={column.id}
          style={
            isGrowColumn(column, resizedColumnIds)
              ? undefined
              : { width: column.getSize() }
          }
        />
      ))}
    </colgroup>
  )
}
