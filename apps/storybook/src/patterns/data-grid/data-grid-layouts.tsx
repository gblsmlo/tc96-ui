import {
  ArchiveIcon,
  PaperPlaneRightIcon,
  TrashIcon,
} from '@phosphor-icons/react'
import { propertyLabels } from '@tc96/ui/lib/vocabulary'
import {
  ActionBar,
  type CollectionDensity,
  CollectionToolbar,
  createSelectColumn,
  DataGrid,
  type DataGridCellValueChange,
  type DataGridColumnDef,
  DataGridColumnsSubmenu,
  DataGridDensitySubmenu,
  DataGridFilterMenu,
  DataGridSearch,
  DataGridSelectionSummary,
  DataGridSortSubmenu,
  type DataGridTable,
  useDataGrid,
  ViewSettings,
  ViewSettingsSection,
} from '@tc96/ui/patterns'
import { type ReactElement, useCallback, useMemo, useState } from 'react'
import { createDataGridColumns } from '../collection/fixtures/task-fields'
import { useTasks } from '../collection/fixtures/task-renderers'
import { initialTasks, people, type Task } from '../collection/fixtures/tasks'
import type { DataGridControls } from './data-grid-controls.ts'
import {
  GRID_PAGE_SIZE,
  type GridItem,
  gridItems,
  itemPrioritySelectOptions,
  itemStatusSelectOptions,
} from './data-grid-data.ts'

export const TASK_PAGE_SIZE = 5

const ignore = () => undefined

const selectionActionBar = <TData,>({
  clearSelection,
  selectedCount,
  selectedRows,
}: Readonly<{
  clearSelection: () => void
  selectedCount: number
  selectedRows: readonly TData[]
}>) => (
  <ActionBar
    actions={[
      {
        items: [
          {
            icon: <PaperPlaneRightIcon aria-hidden="true" />,
            label: 'Enviar',
            onSelect: ignore,
            variant: 'primary',
          },
          {
            icon: <ArchiveIcon aria-hidden="true" />,
            label: 'Arquivar',
            onSelect: ignore,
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
                  { label: 'Duplicar', onSelect: ignore },
                  { label: 'Mover para…', onSelect: ignore },
                ],
                label: 'Organizar',
              },
              {
                items: [
                  {
                    icon: <TrashIcon aria-hidden="true" />,
                    label: 'Excluir',
                    onSelect: ignore,
                    variant: 'destructive',
                  },
                ],
              },
            ],
          },
        ],
      },
    ]}
    onClearSelection={clearSelection}
    selectedCount={selectedCount}
    selectedRows={selectedRows}
  />
)

const itemColumns = (selection: boolean): DataGridColumnDef<GridItem>[] => {
  const columns: DataGridColumnDef<GridItem>[] = [
    {
      accessorKey: 'title',
      header: 'Item',
      meta: { label: 'Item', type: 'title' },
      size: 220,
    },
    {
      accessorKey: 'status',
      header: propertyLabels.status,
      meta: {
        editable: true,
        label: propertyLabels.status,
        options: itemStatusSelectOptions,
        type: 'status',
        variant: 'select',
      },
      size: 160,
    },
    {
      accessorKey: 'owner',
      header: propertyLabels.owner,
      meta: { label: propertyLabels.owner, type: 'person' },
      size: 160,
    },
    {
      accessorKey: 'priority',
      header: propertyLabels.priority,
      meta: {
        badgeVariant: 'outline',
        label: propertyLabels.priority,
        options: itemPrioritySelectOptions,
        type: 'select',
        variant: 'badge',
      },
      size: 130,
    },
    {
      accessorKey: 'due',
      header: propertyLabels.dueDate,
      meta: { label: propertyLabels.dueDate, type: 'date', variant: 'date' },
      size: 130,
    },
    {
      accessorKey: 'hours',
      header: 'Horas',
      meta: { align: 'end', label: 'Horas', type: 'number', variant: 'number' },
      size: 110,
    },
    {
      accessorKey: 'billable',
      header: 'Faturável',
      meta: {
        align: 'center',
        label: 'Faturável',
        type: 'checkbox',
        variant: 'checkbox',
      },
      size: 120,
    },
  ]
  return selection ? [createSelectColumn<GridItem>(), ...columns] : columns
}

const GridToolbar = <TData extends object>({
  table,
}: Readonly<{ table: DataGridTable<TData> }>) => (
  <CollectionToolbar
    right={
      <>
        <DataGridSelectionSummary table={table} />
        <DataGridFilterMenu table={table} />
        <ViewSettings onClearFilters={() => table.resetColumnFilters()}>
          <ViewSettingsSection label="Organizado por">
            <DataGridSortSubmenu table={table} />
            <DataGridDensitySubmenu table={table} />
            <DataGridColumnsSubmenu table={table} />
          </ViewSettingsSection>
        </ViewSettings>
      </>
    }
    left={
      <DataGridSearch
        aria-label="Buscar itens"
        placeholder="Buscar itens…"
        table={table}
      />
    }
  />
)

function ItemsGrid({
  addRow,
  density,
  empty,
  emptyMessage,
  fillColumn,
  grouped,
  loading,
  loadingCell,
  pagination,
  selectedRow,
  selection,
  selectionActions,
  toolbar,
}: Readonly<DataGridControls>): ReactElement {
  const [records, setRecords] = useState<GridItem[]>(() =>
    empty ? [] : [...gridItems],
  )
  const columns = useMemo(() => itemColumns(selection), [selection])
  const onCellValueChange = useCallback(
    ({ columnId, rowId, value }: DataGridCellValueChange) =>
      setRecords((current) =>
        current.map((record) =>
          record.id === rowId ? { ...record, [columnId]: value } : record,
        ),
      ),
    [],
  )
  const addItem = useCallback(
    () =>
      setRecords((current) => [
        ...current,
        {
          billable: false,
          due: '2026-12-15',
          hours: 0,
          day: '2026-12-15',
          end: null,
          id: `item-${current.length + 1}`,
          isAllDay: true,
          owner: 'Ana Lima',
          priority: 'low',
          start: '2026-12-15T12:00:00.000Z',
          status: 'todo',
          title: `Item ${current.length + 1}`,
        },
      ]),
    [],
  )
  const { table } = useDataGrid<GridItem>({
    columns,
    data: records,
    density,
    enablePagination: pagination,
    enableRowSelection: selection,
    getRowId: (record) => record.id,
    onCellValueChange,
    pageSize: GRID_PAGE_SIZE,
    ...(selectedRow
      ? { tableOptions: { initialState: { rowSelection: { 'item-2': true } } } }
      : {}),
  })

  return (
    <div className="flex min-w-0 flex-col gap-2">
      {toolbar ? <GridToolbar table={table} /> : null}
      <DataGrid<GridItem>
        aria-label="Itens da coleção"
        emptyMessage={emptyMessage}
        loading={loading}
        loadingAnatomy={{ cell: loadingCell }}
        loadingCount={pagination ? GRID_PAGE_SIZE : gridItems.length}
        table={table}
        {...(fillColumn ? {} : { fillColumn: false })}
        {...(grouped
          ? { getRowGroup: (record: GridItem) => record.owner }
          : {})}
        {...(addRow ? { onRecordAdd: addItem } : {})}
        {...(selectionActions
          ? { selectionActions: selectionActionBar<GridItem> }
          : {})}
      />
    </div>
  )
}

export const ComposedDataGrid = (props: Readonly<DataGridControls>) => (
  <ItemsGrid
    {...props}
    key={[props.density, props.empty, props.selectedRow].join()}
  />
)

const assigneeOrder = people.map((person) => person.id)

const sortByAssignee = (tasks: readonly Task[]) =>
  [...tasks].sort(
    (a, b) =>
      assigneeOrder.indexOf(a.assigneeId) - assigneeOrder.indexOf(b.assigneeId),
  )

const assigneeName = (task: Task) =>
  people.find((person) => person.id === task.assigneeId)?.name ?? null

export function TasksGrid({
  density = 'medium',
  grouped = false,
  loading = false,
}: Readonly<{
  density?: CollectionDensity
  grouped?: boolean
  loading?: boolean
}>): ReactElement {
  const { tasks, updateTask } = useTasks(initialTasks)
  const columns = useMemo(() => createDataGridColumns(updateTask), [updateTask])
  const rows = useMemo(
    () => (grouped ? sortByAssignee(tasks) : tasks),
    [grouped, tasks],
  )
  const { table } = useDataGrid<Task>({
    columns,
    data: rows,
    enablePagination: true,
    enableRowSelection: true,
    getRowId: (task) => task.id,
    pageSize: TASK_PAGE_SIZE,
  })

  return (
    <DataGrid
      aria-label="Tarefas do lançamento"
      density={density}
      emptyMessage="Nenhuma tarefa para exibir."
      loading={loading}
      loadingAnatomy={{ cell: 'control' }}
      loadingCount={TASK_PAGE_SIZE}
      selectionActions={selectionActionBar<Task>}
      table={table}
      {...(grouped ? { getRowGroup: assigneeName } : {})}
    />
  )
}
