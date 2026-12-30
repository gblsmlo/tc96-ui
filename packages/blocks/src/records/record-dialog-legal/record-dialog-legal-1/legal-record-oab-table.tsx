import { DataTable } from '@tc96/patterns/data-table/data-table'
import type { DataTableColumnDef } from '@tc96/patterns/data-table/data-table-features'
import { createDataTableSelectColumn } from '@tc96/patterns/data-table/data-table-select-column'
import { useDataTable } from '@tc96/patterns/data-table/use-data-table'
import { useMemo } from 'react'
import type {
  RecordDialogLegal1Labels,
  RecordDialogLegal1OabItem,
} from './types'

interface LegalRecordOabTableProps {
  items: readonly RecordDialogLegal1OabItem[]
  labels: RecordDialogLegal1Labels['oab']
  limit: number
  onSelectedChange: (numbers: readonly string[]) => void
  selected: readonly string[]
  when: (value: string, format: 'dateLong' | 'dateNumeric') => string
}

const isSelectable = (item: RecordDialogLegal1OabItem) =>
  item.state === null || item.state === 'failed'

const WrappedCell = ({ children }: Readonly<{ children: string }>) => (
  <span className="block min-w-16 whitespace-normal leading-snug">
    {children}
  </span>
)

/** The table of lawsuits found by an OAB lookup, with a checkbox per selectable row and a selection limit. Internal to `RecordDialogLegal1`. */
export function LegalRecordOabTable({
  items,
  labels,
  limit,
  onSelectedChange,
  selected,
  when,
}: Readonly<LegalRecordOabTableProps>) {
  const columns = useMemo<
    DataTableColumnDef<RecordDialogLegal1OabItem>[]
  >(() => {
    const selectColumn = createDataTableSelectColumn<RecordDialogLegal1OabItem>(
      {
        getRowLabel: (item) => labels.select(item.number),
        selectAllLabel: labels.selectColumn,
      },
    )
    return [
      selectColumn,
      {
        accessorKey: 'number',
        header: labels.columns.number,
        id: 'number',
      },
      {
        accessorKey: 'publications',
        header: labels.columns.publications,
        id: 'publications',
        meta: { align: 'end' },
      },
      {
        accessorFn: (item) => when(item.lastPublication, 'dateNumeric'),
        header: labels.columns.lastPublication,
        id: 'lastPublication',
      },
      {
        accessorFn: (item) => labels.states[item.state ?? 'none'],
        cell: ({ getValue }) => <WrappedCell>{String(getValue())}</WrappedCell>,
        header: labels.columns.state,
        id: 'state',
      },
    ]
  }, [labels, when])

  const rowSelection = useMemo(
    () => Object.fromEntries(selected.map((number) => [number, true as const])),
    [selected],
  )

  const { table } = useDataTable<RecordDialogLegal1OabItem>({
    columns,
    data: [...items],
    enableRowSelection: true,
    enableSorting: false,
    getRowId: (item) => item.number,
    onRowSelectionChange: (next) =>
      onSelectedChange(
        Object.keys(next)
          .filter((number) => next[number])
          .slice(0, limit),
      ),
    rowSelection,
    tableOptions: {
      enableRowSelection: (row) =>
        isSelectable(row.original) &&
        (selected.includes(row.original.number) || selected.length < limit),
    },
  })

  return <DataTable table={table} />
}
