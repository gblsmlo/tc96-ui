import {
  DataGrid,
  type DataGridColumnDef,
  DataGridExpandToggle,
  type DataGridProps,
  useDataGrid,
} from '@tc96/patterns'
import type { ComponentType } from 'react'
import preview from '../../../.storybook/preview'
import {
  DataGridCanvas,
  dataGridControls,
  type QueueTask,
  queue,
  subtasksOf,
} from './data-grid-fixtures.tsx'
import { dataGridPtBr } from './fixtures/data-grid-texts.ts'

const meta = preview.meta({
  args: {
    'aria-label': 'Fila de tarefas',
    columnMenuLabels: dataGridPtBr.columnMenuLabels,
    loadingLabel: dataGridPtBr.loadingLabel,
    paginationLabels: dataGridPtBr.paginationLabels,
  },
  component: DataGrid<QueueTask> as ComponentType<
    Omit<DataGridProps<QueueTask>, 'table'>
  >,
  decorators: [DataGridCanvas],
  parameters: { controls: dataGridControls },
  tags: ['!autodocs'],
  title: 'Patterns/DataGrid/Layouts',
})

const columns: DataGridColumnDef<QueueTask>[] = [
  {
    accessorKey: 'title',
    cell: ({ row }) => (
      <DataGridExpandToggle
        getLabel={(current, expanded) =>
          `${expanded ? 'Recolher' : 'Expandir'} subtarefas de ${current.original.title}`
        }
        row={row}
      >
        <span className="truncate">{row.original.title}</span>
      </DataGridExpandToggle>
    ),
    header: 'Tarefa',
    meta: { label: 'Tarefa' },
    size: 360,
  },
  {
    accessorKey: 'status',
    header: 'Status',
    meta: { label: 'Status' },
    size: 160,
  },
]

/** For rows that hold rows of their own. */
export const Tree = meta.story({
  render: function Render(args) {
    const { table } = useDataGrid<QueueTask>({
      columns,
      data: queue,
      enableExpanding: true,
      getRowId: (task) => task.id,
      getSubRows: subtasksOf,
      tableOptions: { initialState: { expanded: { 'T-1': true } } },
    })
    return <DataGrid {...args} table={table} />
  },
})
