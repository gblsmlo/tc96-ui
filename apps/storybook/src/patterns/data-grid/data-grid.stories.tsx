import {
  ArchiveIcon,
  PaperPlaneRightIcon,
  TrashIcon,
} from '@phosphor-icons/react'
import { properties as ptBRPropertyLabels } from '@tc96/locales/pt-BR/patterns/properties'
import {
  ActionBar,
  createDataGridSelectColumn,
  DataGrid,
  DataGridCell,
  DataGridColumnsSubmenu,
  DataGridConditionFilters,
  DataGridDensitySubmenu,
  DataGridExpandToggle,
  DataGridFilterMenu,
  DataGridPagination,
  type DataGridColumnDef,
  type DataGridProps,
  DataGridSearch,
  DataGridSelectionSummary,
  DataGridSortSubmenu,
  DateProperty,
  PersonProperty,
  SelectProperty,
  TextProperty,
  useDataGrid,
} from '@tc96/patterns'
import { type ComponentType, useMemo, useState } from 'react'
import preview from '../../../.storybook/preview'
import { propertyLabels } from '../../config/vocabulary.ts'
import { actionBarPtBr } from '../action-bar/fixtures/action-bar-texts.ts'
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
import {
  DataGridCanvas,
  dataGridControls,
  GRID_PAGE_SIZE,
} from './data-grid-fixtures.tsx'
import {
  dataGridPtBr,
  dataGridSelectColumnPtBr,
} from './fixtures/data-grid-texts.ts'

const meta = preview.meta({
  args: {
    'aria-label': 'Tarefas do lançamento',
    columnMenuLabels: dataGridPtBr.columnMenuLabels,
    emptyMessage: 'Nenhuma tarefa para exibir.',
    loadingAnatomy: { cell: 'control' },
    loadingLabel: dataGridPtBr.loadingLabel,
    paginationLabels: dataGridPtBr.paginationLabels,
  },
  component: DataGrid<Task> as ComponentType<
    Omit<DataGridProps<Task>, 'table'>
  >,
  decorators: [DataGridCanvas],
  parameters: {
    controls: dataGridControls,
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
    const { table } = useDataGrid<Task>({
      columns,
      data: tasks,
      enablePagination: true,
      enableRowSelection: true,
      getRowId: (task) => task.id,
      pageSize: GRID_PAGE_SIZE,
    })
    return (
      <DataGrid
        {...args}
        selectionActions={(selection) => <SelectionBar {...selection} />}
        table={table}
      />
    )
  },
  subcomponents: {
    DataGridCell,
    DataGridColumnsSubmenu,
    DataGridConditionFilters,
    DataGridDensitySubmenu,
    DataGridExpandToggle,
    DataGridFilterMenu,
    DataGridPagination,
    DataGridSearch,
    DataGridSelectionSummary,
    DataGridSortSubmenu,
  },
  tags: ['autodocs'],
  title: 'Patterns/DataGrid',
})

const createColumns = (onChange: UpdateTask): DataGridColumnDef<Task>[] => [
  createDataGridSelectColumn<Task>(dataGridSelectColumnPtBr),
  {
    accessorKey: 'title',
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
    meta: { label: propertyLabels.status, variant: 'custom' },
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
    meta: {
      label: propertyLabels.priority,
      variant: 'custom',
    },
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
    meta: { label: propertyLabels.owner, variant: 'custom' },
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
    meta: { label: propertyLabels.dueDate, variant: 'custom' },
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
    meta: { label: 'Estimativa', variant: 'custom' },
  },
]

function SelectionBar({
  clearSelection,
  selectedCount,
  selectedRows,
}: Readonly<{
  clearSelection: () => void
  selectedCount: number
  selectedRows: readonly Task[]
}>) {
  return (
    <ActionBar
      actions={[
        {
          items: [
            {
              icon: <PaperPlaneRightIcon aria-hidden="true" />,
              label: 'Enviar',
              onSelect: () => undefined,
              variant: 'primary',
            },
            {
              icon: <ArchiveIcon aria-hidden="true" />,
              label: 'Arquivar',
              onSelect: () => undefined,
            },
          ],
        },
        {
          items: [
            {
              label: 'Mais opções',
              submenu: [
                {
                  items: [
                    { label: 'Duplicar', onSelect: () => undefined },
                    { label: 'Mover para…', onSelect: () => undefined },
                  ],
                  label: 'Organizar',
                },
                {
                  items: [
                    {
                      icon: <TrashIcon aria-hidden="true" />,
                      label: 'Excluir',
                      onSelect: () => undefined,
                      variant: 'destructive',
                    },
                  ],
                },
              ],
            },
          ],
        },
      ]}
      clearSelectionLabel={actionBarPtBr.clearSelectionLabel}
      formatSelection={actionBarPtBr.formatSelection}
      label={actionBarPtBr.label}
      moveLabel={actionBarPtBr.moveLabel}
      onClearSelection={clearSelection}
      selectedCount={selectedCount}
      selectedRows={selectedRows}
    />
  )
}

export const Default = meta.story()
