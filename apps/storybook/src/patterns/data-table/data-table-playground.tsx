import {
  DataGridPagination,
  DataTable,
  type DataTableColumnDef,
  DataTableDescription,
  type DataTableProps,
  DataTableTitle,
  DataTableTitleCell,
  useDataTable,
} from '@tc96/patterns'
import { Checkbox } from '@tc96/primitives/checkbox'
import { type ReactElement, useCallback, useMemo } from 'react'
import { DescriptionSegments } from '../collection/fixtures/description-segments'
import {
  AssigneeField,
  DueField,
  EstimateField,
  PriorityField,
  StatusField,
  type UpdateTask,
} from '../collection/fixtures/task-fields'
import { useTasks } from '../collection/fixtures/task-renderers'
import { initialTasks, type Task } from '../collection/fixtures/tasks'
import type { DataTableControls } from './data-table-controls.ts'
import { propertyLabels } from '../../vocabulary/pt-br/vocabulary.ts'
import { dataGridPaginationPtBr } from '../../vocabulary/pt-br/patterns/data-grid.ts'
import { dataTablePtBr } from '../../vocabulary/pt-br/patterns/data-table.ts'

export const PLAYGROUND_PAGE_SIZE = 5

const sumInHours = (value: number, aggregation: 'count' | 'sum') =>
  aggregation === 'sum' ? `${value} h` : String(value)

const selectColumn: DataTableColumnDef<Task> = {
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
}

const taskColumns = ({
  description,
  footer,
  onChange,
  selection,
}: Readonly<{
  description: boolean
  footer: boolean
  onChange: UpdateTask
  selection: boolean
}>) => {
  const columns: DataTableColumnDef<Task>[] = [
    {
      accessorKey: 'title',
      cell: ({ row }) => (
        <DataTableTitleCell>
          <DataTableTitle>{row.original.title}</DataTableTitle>
          {description ? (
            <DataTableDescription>
              <DescriptionSegments
                segments={[row.original.id, row.original.description]}
              />
            </DataTableDescription>
          ) : null}
        </DataTableTitleCell>
      ),
      header: 'Tarefa',
      meta: footer
        ? { aggregations: ['count'], grow: true, label: 'Tarefa' }
        : { grow: true, label: 'Tarefa' },
      minSize: 200,
      size: 320,
    },
    {
      accessorKey: 'status',
      cell: ({ row }) => (
        <StatusField onChange={onChange} task={row.original} variant="plain" />
      ),
      header: propertyLabels.status,
      meta: { label: propertyLabels.status },
      size: 160,
    },
    {
      accessorKey: 'priority',
      cell: ({ row }) => (
        <PriorityField
          onChange={onChange}
          task={row.original}
          variant="plain"
        />
      ),
      header: propertyLabels.priority,
      meta: { label: propertyLabels.priority },
      size: 140,
    },
    {
      accessorKey: 'assigneeId',
      cell: ({ row }) => (
        <AssigneeField
          onChange={onChange}
          task={row.original}
          variant="plain"
        />
      ),
      header: propertyLabels.owner,
      meta: { label: propertyLabels.owner },
      size: 180,
    },
    {
      cell: ({ row }) => (
        <DueField onChange={onChange} task={row.original} variant="plain" />
      ),
      header: propertyLabels.dueDate,
      id: 'due',
      meta: { label: propertyLabels.dueDate },
      size: 140,
    },
    {
      accessorKey: 'estimate',
      cell: ({ row }) => (
        <EstimateField
          onChange={onChange}
          task={row.original}
          variant="plain"
        />
      ),
      header: 'Estimativa',
      meta: footer
        ? {
            aggregations: ['count', 'sum'],
            formatAggregation: sumInHours,
            label: 'Estimativa',
          }
        : { label: 'Estimativa' },
    },
  ]
  return selection ? [selectColumn, ...columns] : columns
}

const ignoreTask = () => undefined

const secondTaskId = initialTasks[1]?.id ?? ''

interface PlaygroundTableProps extends DataTableControls {
  onOpen?: (task: Task) => void
}

function PlaygroundTable({
  bordered,
  density,
  description,
  empty,
  emptyMessage,
  footer,
  loading,
  loadingCell,
  loadingLines,
  onOpen = ignoreTask,
  pagination,
  resizable,
  rowClick,
  selectedRow,
  selection,
}: Readonly<PlaygroundTableProps>): ReactElement {
  const { tasks, updateTask } = useTasks(initialTasks)
  const columns = useMemo(
    () => taskColumns({ description, footer, onChange: updateTask, selection }),
    [description, footer, selection, updateTask],
  )
  const { table } = useDataTable<Task>({
    columns,
    data: empty ? [] : tasks,
    enableColumnResizing: resizable,
    enablePagination: pagination,
    enableRowSelection: selection,
    getRowId: (task) => task.id,
    pageSize: PLAYGROUND_PAGE_SIZE,
    ...(selectedRow
      ? {
          tableOptions: {
            initialState: { rowSelection: { [secondTaskId]: true } },
          },
        }
      : {}),
  })
  const onRowOpen = useCallback<NonNullable<DataTableProps<Task>['onRowOpen']>>(
    (row) => onOpen(row.original),
    [onOpen],
  )

  return (
    <div className="flex min-w-0 flex-col gap-2">
      <DataTable<Task>
        {...dataTablePtBr}
        aria-label="Tarefas do lançamento"
        bordered={bordered}
        defaultAggregations={footer ? { estimate: 'sum', title: 'count' } : {}}
        density={density}
        emptyMessage={emptyMessage}
        loading={loading}
        loadingAnatomy={{ cell: loadingCell, lines: loadingLines }}
        loadingCount={pagination ? PLAYGROUND_PAGE_SIZE : tasks.length}
        table={table}
        {...(rowClick
          ? {
              getRowOpenLabel: (row: { original: Task }) =>
                `Abrir ${row.original.title}`,
              onRowOpen,
            }
          : {})}
      />
      {pagination && !loading ? (
        <DataGridPagination {...dataGridPaginationPtBr} table={table} />
      ) : null}
    </div>
  )
}

export const PlaygroundDataTable = (props: Readonly<PlaygroundTableProps>) => (
  <PlaygroundTable
    {...props}
    key={[props.selectedRow, props.footer, props.selection].join()}
  />
)
