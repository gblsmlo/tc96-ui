interface SizedColumn {
  getSize: () => number
  id: string
}

export const NON_LABEL_COLUMN_IDS: readonly string[] = [
  'select',
  'actions',
  'drag',
]

export const FIXED_TABLE_CLASS =
  'table-fixed [&_td]:overflow-hidden [&_td]:text-ellipsis [&_th]:overflow-hidden'

export const fillColumnIdOf = (columns: readonly SizedColumn[]) =>
  columns.filter((column) => !NON_LABEL_COLUMN_IDS.includes(column.id)).at(-1)
    ?.id

export function DataTableColGroup({
  columns,
}: Readonly<{ columns: readonly SizedColumn[] }>) {
  const fillColumnId = fillColumnIdOf(columns)

  return (
    <colgroup>
      {columns.map((column) => (
        <col
          key={column.id}
          style={
            column.id === fillColumnId ? undefined : { width: column.getSize() }
          }
        />
      ))}
    </colgroup>
  )
}
