import { calendarDateKey } from '@tc96/core/helpers/calendar-date'
import { toZonedDateTime } from '@tc96/core/helpers/zoned-date-time'
import {
  createSelectColumn,
  type DataGridColumnDef,
  type DataTableAggregations,
  type DataTableColumnDef,
  type DataTableColumnMeta,
  DateProperty,
  PersonProperty,
  type PersonPropertyOption,
  SelectProperty,
  TextProperty,
} from '@tc96/patterns'
import { Checkbox } from '@tc96/primitives/checkbox'
import { ptBRPropertyLabels } from '../../properties/properties-labels.ts'
import {
  isPriority,
  isStatus,
  NOW,
  people,
  priorityOptions,
  statusOptions,
  type Task,
  TIME_ZONE,
} from './tasks'
import { propertyLabels } from '../../../vocabulary/pt-br/vocabulary.ts'
import { dataGridSelectColumnPtBr } from '../../../vocabulary/pt-br/patterns/data-grid.ts'

export type TaskChange = Partial<Omit<Task, 'id'>>
export type UpdateTask = (id: string, change: TaskChange) => void

export function StatusField({
  onChange,
  task,
  variant,
}: Readonly<{
  onChange: UpdateTask
  task: Task
  variant?: 'badge' | 'plain'
}>) {
  return (
    <SelectProperty
      ariaLabel="Status"
      onValueChange={(value) => {
        if (value && isStatus(value)) onChange(task.id, { status: value })
      }}
      options={statusOptions}
      value={task.status}
      variant={variant}
    />
  )
}

export const personOptions: readonly PersonPropertyOption[] = people.map(
  (person) => ({
    fallback: person.initials,
    label: person.name,
    value: person.id,
  }),
)

export function AssigneeField({
  avatarSize,
  display = 'full',
  onChange,
  task,
  variant,
}: Readonly<{
  avatarSize?: 'sm'
  display?: 'avatar' | 'full'
  onChange: UpdateTask
  task: Task
  variant?: 'badge' | 'plain'
}>) {
  return (
    <PersonProperty
      placeholder="Sem responsável"
      ariaLabel="Responsável"
      avatarSize={avatarSize}
      display={display}
      onValueChange={(value) => onChange(task.id, { assigneeId: value })}
      options={personOptions}
      value={task.assigneeId}
      variant={variant}
    />
  )
}

export const dayKey = (iso: string) =>
  calendarDateKey(toZonedDateTime(new Date(iso), TIME_ZONE).date)

export const dueOf = (task: Task) => task.end ?? task.start

export const moveDue = (task: Task, picked: string): TaskChange => {
  const delta =
    Date.parse(`${dayKey(picked)}T00:00:00Z`) -
    Date.parse(`${dayKey(dueOf(task))}T00:00:00Z`)
  const shift = (iso: string) => new Date(Date.parse(iso) + delta).toISOString()

  return { end: task.end ? shift(task.end) : null, start: shift(task.start) }
}

export function DueField({
  onChange,
  task,
  variant,
}: Readonly<{
  onChange: UpdateTask
  task: Task
  variant?: 'badge' | 'plain'
}>) {
  return (
    <DateProperty
      allowClear={false}
      ariaLabel="Prazo"
      isOverdue={
        task.status !== 'done' && Date.parse(dueOf(task)) < NOW.getTime()
      }
      locale="pt-BR"
      onValueChange={(value) => {
        if (value) onChange(task.id, moveDue(task, value))
      }}
      timeZone={TIME_ZONE}
      value={dueOf(task)}
      variant={variant}
      labels={ptBRPropertyLabels.date}
    />
  )
}

export function EstimateField({
  onChange,
  task,
  variant,
}: Readonly<{
  onChange: UpdateTask
  task: Task
  variant?: 'badge' | 'plain'
}>) {
  return (
    <TextProperty
      ariaLabel="Estimativa"
      editing="inline"
      variant={variant}
      onCommit={(value) => {
        const hours = Number.parseFloat(value ?? '')
        onChange(task.id, {
          estimate: Number.isFinite(hours) && hours >= 0 ? hours : 0,
        })
      }}
      value={`${task.estimate} h`}
      labels={{
        ...ptBRPropertyLabels.text,
        fallback: 'Sem estimativa',
        inputPlaceholder: 'Ex.: 8 h',
      }}
    />
  )
}

export function PriorityField({
  onChange,
  task,
  variant,
}: Readonly<{
  onChange: UpdateTask
  task: Task
  variant?: 'badge' | 'plain'
}>) {
  return (
    <SelectProperty
      ariaLabel="Prioridade"
      onValueChange={(value) => {
        if (value && isPriority(value)) onChange(task.id, { priority: value })
      }}
      options={priorityOptions}
      value={task.priority}
      variant={variant}
    />
  )
}

export const createDataGridColumns = (
  onChange: UpdateTask,
): DataGridColumnDef<Task>[] => [
  createSelectColumn<Task>(dataGridSelectColumnPtBr),
  {
    accessorKey: 'title',
    enableHiding: false,
    header: 'Tarefa',
    meta: { label: 'Tarefa', type: 'title' },
    minSize: 240,
  },
  {
    accessorKey: 'status',
    cell: ({ row }) => <StatusField onChange={onChange} task={row.original} />,
    header: propertyLabels.status,
    meta: { label: propertyLabels.status, type: 'status' },
    minSize: 170,
  },
  {
    accessorKey: 'priority',
    cell: ({ row }) => (
      <PriorityField onChange={onChange} task={row.original} />
    ),
    header: propertyLabels.priority,
    meta: { label: propertyLabels.priority, type: 'select' },
    minSize: 150,
  },
  {
    accessorKey: 'assigneeId',
    cell: ({ row }) => (
      <AssigneeField onChange={onChange} task={row.original} />
    ),
    header: propertyLabels.owner,
    meta: { label: propertyLabels.owner, type: 'person' },
    minSize: 190,
  },
  {
    accessorFn: dueOf,
    cell: ({ row }) => <DueField onChange={onChange} task={row.original} />,
    header: propertyLabels.dueDate,
    id: 'due',
    meta: { label: propertyLabels.dueDate, type: 'date' },
    minSize: 150,
  },
  {
    accessorKey: 'estimate',
    cell: ({ row }) => (
      <EstimateField onChange={onChange} task={row.original} />
    ),
    header: 'Estimativa',
    meta: { label: 'Estimativa', type: 'number' },
    minSize: 150,
  },
]

const countedColumn: DataTableColumnMeta<Task> = { aggregations: ['count'] }

export const taskTableAggregations: DataTableAggregations = {
  estimate: 'sum',
  title: 'count',
}

export const createDataTableColumns = (
  onChange: UpdateTask,
): DataTableColumnDef<Task>[] => [
  {
    cell: ({ row }) => (
      <Checkbox
        aria-label={`Selecionar ${row.original.title}`}
        checked={row.getIsSelected()}
        disabled={!row.getCanSelect()}
        onCheckedChange={(value) => row.toggleSelected(Boolean(value))}
      />
    ),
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
    enableResizing: false,
    id: 'select',
    size: 40,
  },
  {
    accessorKey: 'title',
    cell: ({ row }) => (
      <div className="flex min-w-0 flex-col gap-0.5">
        <span className="font-medium">{row.original.title}</span>
        <span className="truncate text-muted-foreground text-xs">
          {row.original.id} · {row.original.description}
        </span>
      </div>
    ),
    header: 'Tarefa',
    meta: countedColumn,
    minSize: 160,
    size: 320,
  },
  {
    accessorKey: 'status',
    cell: ({ row }) => <StatusField onChange={onChange} task={row.original} />,
    header: propertyLabels.status,
    meta: countedColumn,
    size: 170,
  },
  {
    accessorKey: 'priority',
    cell: ({ row }) => (
      <PriorityField onChange={onChange} task={row.original} />
    ),
    header: propertyLabels.priority,
    meta: countedColumn,
  },
  {
    accessorKey: 'assigneeId',
    cell: ({ row }) => (
      <AssigneeField onChange={onChange} task={row.original} />
    ),
    header: propertyLabels.owner,
    meta: countedColumn,
    size: 170,
  },
  {
    cell: ({ row }) => <DueField onChange={onChange} task={row.original} />,
    header: propertyLabels.dueDate,
    id: 'due',
    meta: countedColumn,
  },
  {
    accessorKey: 'estimate',
    cell: ({ row }) => (
      <EstimateField onChange={onChange} task={row.original} />
    ),
    header: 'Estimativa',
    meta: {
      aggregations: ['count', 'sum'],
      formatAggregation: (value, aggregation) =>
        aggregation === 'sum' ? `${value} h` : String(value),
    } satisfies DataTableColumnMeta<Task>,
  },
]
