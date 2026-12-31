import { properties as ptBRPropertyLabels } from '@tc96/locales/pt-BR/patterns/properties'
import {
  DataTable,
  type DataTableColumnDef,
  type DataTableProps,
  DataTableTitle,
  DataTableTitleCell,
  DateProperty,
  PersonProperty,
  SelectProperty,
  TextProperty,
  useDataTable,
} from '@tc96/patterns'
import { Checkbox } from '@tc96/primitives/checkbox'
import { type ComponentType, useMemo, useState } from 'react'
import { fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import { propertyLabels } from '../../config/vocabulary.ts'
import {
  comparePriority,
  compareStatus,
  dueOf,
  moveDue,
  personOptions,
  type UpdateTask,
} from '../collection/fixtures/task-fields'
import {
  initialTasks,
  isPriority,
  isStatus,
  NOW,
  priorityOptions,
  statusOptions,
  type Task,
  TIME_ZONE,
} from '../collection/fixtures/tasks'
import { DataTableCanvas, dataTableControls } from './data-table-fixtures'
import { dataTablePtBr } from './fixtures/data-table-texts.ts'

const meta = preview.meta({
  args: {
    'aria-label': 'Tarefas do lançamento',
    emptyMessage: 'Nenhuma tarefa para exibir.',
    getRowOpenLabel: (row: { original: Task }) => `Abrir ${row.original.title}`,
    loadingCount: initialTasks.length,
    loadingLabel: dataTablePtBr.loadingLabel,
    onRowOpen: fn(),
  },
  component: DataTable<Task> as ComponentType<
    Omit<DataTableProps<Task>, 'table'>
  >,
  decorators: [DataTableCanvas],
  parameters: {
    controls: dataTableControls,
  },
  render: function Render(args) {
    const [tasks, setTasks] = useState(initialTasks)
    const columns = useMemo(
      () =>
        createColumns((id, change) =>
          setTasks((current) =>
            current.map((task) =>
              task.id === id ? { ...task, ...change } : task,
            ),
          ),
        ),
      [],
    )
    const { table } = useDataTable<Task>({
      columns,
      data: tasks,
      enableRowSelection: true,
      getRowId: (task) => task.id,
    })
    return <DataTable {...args} table={table} />
  },
  tags: ['!autodocs'],
  title: 'Patterns/DataTable/States',
})

const createColumns = (onChange: UpdateTask): DataTableColumnDef<Task>[] => [
  {
    cell: ({ row }) => (
      <Checkbox
        aria-label={`Selecionar ${row.original.title}`}
        checked={row.getIsSelected()}
        disabled={!row.getCanSelect()}
        onCheckedChange={(value) => row.toggleSelected(Boolean(value))}
      />
    ),
    enableResizing: false,
    header: ({ table }) => (
      <Checkbox
        aria-label="Selecionar todas as tarefas"
        checked={table.getIsAllPageRowsSelected()}
        indeterminate={
          table.getIsSomePageRowsSelected() && !table.getIsAllPageRowsSelected()
        }
        onCheckedChange={(value) =>
          table.toggleAllPageRowsSelected(Boolean(value))
        }
      />
    ),
    id: 'select',
    size: 40,
  },
  {
    accessorKey: 'title',
    cell: ({ row }) => (
      <DataTableTitleCell>
        <DataTableTitle>{row.original.title}</DataTableTitle>
      </DataTableTitleCell>
    ),
    header: 'Tarefa',
    meta: { grow: true, label: 'Tarefa' },
    minSize: 200,
    size: 320,
  },
  {
    accessorKey: 'status',
    cell: ({ row: { original: task } }) => (
      <SelectProperty
        ariaLabel="Status"
        onValueChange={(value) => {
          if (value && isStatus(value)) onChange(task.id, { status: value })
        }}
        options={statusOptions}
        value={task.status}
        variant="plain"
      />
    ),
    header: propertyLabels.status,
    meta: { label: propertyLabels.status },
    size: 160,
    sortFn: (a, b) => compareStatus(a.original, b.original),
  },
  {
    accessorKey: 'priority',
    cell: ({ row: { original: task } }) => (
      <SelectProperty
        ariaLabel="Prioridade"
        onValueChange={(value) => {
          if (value && isPriority(value)) onChange(task.id, { priority: value })
        }}
        options={priorityOptions}
        value={task.priority}
        variant="plain"
      />
    ),
    header: propertyLabels.priority,
    meta: { label: propertyLabels.priority },
    size: 160,
    sortFn: (a, b) => comparePriority(a.original, b.original),
  },
  {
    accessorKey: 'assigneeId',
    cell: ({ row: { original: task } }) => (
      <PersonProperty
        ariaLabel="Responsável"
        onValueChange={(value) => onChange(task.id, { assigneeId: value })}
        options={personOptions}
        placeholder="Sem responsável"
        value={task.assigneeId}
        variant="plain"
      />
    ),
    header: propertyLabels.owner,
    meta: { label: propertyLabels.owner },
    size: 180,
  },
  {
    accessorFn: dueOf,
    cell: ({ row: { original: task } }) => (
      <DateProperty
        allowClear={false}
        ariaLabel="Prazo"
        isOverdue={
          task.status !== 'done' && Date.parse(dueOf(task)) < NOW.getTime()
        }
        labels={ptBRPropertyLabels.date}
        locale="pt-BR"
        onValueChange={(value) => {
          if (value) onChange(task.id, moveDue(task, value))
        }}
        timeZone={TIME_ZONE}
        value={dueOf(task)}
        variant="plain"
      />
    ),
    header: propertyLabels.dueDate,
    id: 'due',
    meta: { label: propertyLabels.dueDate },
    size: 140,
  },
  {
    accessorKey: 'estimate',
    cell: ({ row: { original: task } }) => (
      <TextProperty
        ariaLabel="Estimativa"
        editing="inline"
        labels={{
          ...ptBRPropertyLabels.text,
          fallback: 'Sem estimativa',
          inputPlaceholder: 'Ex.: 8 h',
        }}
        onCommit={(value) => {
          const hours = Number.parseFloat(value ?? '')
          onChange(task.id, {
            estimate: Number.isFinite(hours) && hours >= 0 ? hours : 0,
          })
        }}
        value={`${task.estimate} h`}
        variant="plain"
      />
    ),
    header: 'Estimativa',
    meta: { label: 'Estimativa' },
  },
]

/** The rows are on their way; the user already reads the columns. */
export const Loading = meta.story({ args: { loading: true } })

const noTasks: Task[] = []

const emptyColumns = createColumns(() => undefined)

/** There is no row to open; the message says so. */
export const Empty = meta.story({
  render: function Render(args) {
    const { table } = useDataTable<Task>({
      columns: emptyColumns,
      data: noTasks,
      enableRowSelection: true,
      getRowId: (task) => task.id,
    })
    return <DataTable {...args} table={table} />
  },
})

/** One row is marked; the user can act on it or clear the mark. */
export const SelectedRow = meta.story({
  render: function Render(args) {
    const [tasks, setTasks] = useState(initialTasks)
    const columns = useMemo(
      () =>
        createColumns((id, change) =>
          setTasks((current) =>
            current.map((task) =>
              task.id === id ? { ...task, ...change } : task,
            ),
          ),
        ),
      [],
    )
    const { table } = useDataTable<Task>({
      columns,
      data: tasks,
      enableRowSelection: true,
      getRowId: (task) => task.id,
      tableOptions: { initialState: { rowSelection: { 'TSK-102': true } } },
    })
    return <DataTable {...args} table={table} />
  },
})
