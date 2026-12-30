import {
  DataTable,
  type DataTableColumnDef,
  DataTableExpandToggle,
  type DataTableProps,
  useDataTable,
} from '@tc96/patterns'
import type { ComponentType } from 'react'
import preview from '../../../.storybook/preview'
import {
  DataTableCanvas,
  dataTableControls,
  type QueueTask,
  queue,
  subtasksOf,
} from './data-table-fixtures'
import { dataTablePtBr } from './fixtures/data-table-texts.ts'

const meta = preview.meta({
  args: {
    'aria-label': 'Fila de tarefas',
    loadingLabel: dataTablePtBr.loadingLabel,
  },
  component: DataTable<QueueTask> as ComponentType<
    Omit<DataTableProps<QueueTask>, 'table'>
  >,
  decorators: [DataTableCanvas],
  parameters: { controls: dataTableControls },
  tags: ['!autodocs'],
  title: 'Patterns/DataTable/Layouts',
})

const columns: DataTableColumnDef<QueueTask>[] = [
  {
    accessorKey: 'title',
    cell: ({ row }) => (
      <DataTableExpandToggle
        getLabel={(current, expanded) =>
          `${expanded ? 'Recolher' : 'Expandir'} subtarefas de ${current.original.title}`
        }
        row={row}
      >
        <span className="truncate">{row.original.title}</span>
      </DataTableExpandToggle>
    ),
    header: 'Tarefa',
  },
  { accessorKey: 'status', header: 'Status' },
]

/** For rows that hold rows of their own. */
export const Tree = meta.story({
  render: function Render(args) {
    const { table } = useDataTable<QueueTask>({
      columns,
      data: queue,
      enableExpanding: true,
      getRowId: (task) => task.id,
      getSubRows: subtasksOf,
      tableOptions: { initialState: { expanded: { 'T-1': true } } },
    })
    return <DataTable {...args} table={table} />
  },
})
