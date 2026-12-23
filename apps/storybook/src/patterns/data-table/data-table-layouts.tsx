import {
  GlobeHemisphereEastIcon,
  GlobeHemisphereWestIcon,
  GlobeIcon,
} from '@phosphor-icons/react'
import {
  CollectionToolbar,
  DataGridPagination,
  DataTable,
  type DataTableColumnDef,
  DataTableColumnsSubmenu,
  DataTableDescription,
  type DataTableGroupCellContext,
  type DataTableProps,
  type DataTableRowSkeletonAnatomy,
  type DataTableTable,
  DataTableTitle,
  DataTableTitleCell,
  useDataTable,
  ViewSettings,
  ViewSettingsSection,
} from '@tc96/patterns'
import { Checkbox } from '@tc96/primitives/checkbox'
import { type ReactElement, useCallback, useMemo } from 'react'
import {
  type CollectionItem,
  collectionItems,
  statusLabelOf,
} from '../collection/fixtures/default-collection'
import {
  createDataTableColumns,
  taskTableAggregations,
} from '../collection/fixtures/task-fields'
import { useTasks } from '../collection/fixtures/task-renderers'
import { initialTasks, type Task } from '../collection/fixtures/tasks'
import type { DataTableControls } from './data-table-controls.ts'
import { propertyLabels } from '../../vocabulary/pt-br/vocabulary.ts'
import {
  collectionToolbarPtBr,
  viewSettingsPtBr,
} from '../../vocabulary/pt-br/patterns/collection.ts'
import { dataGridPaginationPtBr } from '../../vocabulary/pt-br/patterns/data-grid.ts'
import {
  dataTableColumnsSubmenuPtBr,
  dataTablePtBr,
} from '../../vocabulary/pt-br/patterns/data-table.ts'

export const TASK_PAGE_SIZE = 5

const ITEM_PAGE_SIZE = 5

const sumInHours = (value: number, aggregation: 'count' | 'sum') =>
  aggregation === 'sum' ? `${value} h` : String(value)

const selectColumn: DataTableColumnDef<CollectionItem> = {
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
      aria-label="Selecionar todos os itens"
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

const itemColumns = ({
  description,
  footer,
  selection,
}: Readonly<{
  description: boolean
  footer: boolean
  selection: boolean
}>) => {
  const columns: DataTableColumnDef<CollectionItem>[] = [
    {
      accessorKey: 'title',
      cell: ({ row }) =>
        description ? (
          <DataTableTitleCell>
            <DataTableTitle>{row.original.title}</DataTableTitle>
            <DataTableDescription>{row.original.owner}</DataTableDescription>
          </DataTableTitleCell>
        ) : (
          <span className="font-medium">{row.original.title}</span>
        ),
      header: 'Item',
      meta: footer
        ? { aggregations: ['count'], label: 'Item' }
        : { label: 'Item' },
      minSize: 160,
      size: 280,
    },
    {
      accessorKey: 'owner',
      header: propertyLabels.owner,
      meta: { label: propertyLabels.owner },
      size: 200,
    },
    {
      accessorFn: (item) => statusLabelOf(item.status),
      header: propertyLabels.status,
      id: 'status',
      meta: { label: propertyLabels.status },
      size: 180,
    },
    {
      accessorKey: 'hours',
      cell: ({ row }) => (
        <span className="tabular-nums">{row.original.hours} h</span>
      ),
      header: 'Horas',
      meta: footer
        ? {
            aggregations: ['count', 'sum'],
            formatAggregation: sumInHours,
            label: 'Horas',
          }
        : { label: 'Horas' },
    },
  ]
  return selection ? [selectColumn, ...columns] : columns
}

const ColumnsToolbar = <TData extends object>({
  table,
}: Readonly<{ table: DataTableTable<TData> }>) => (
  <CollectionToolbar
    {...collectionToolbarPtBr}
    right={
      <ViewSettings {...viewSettingsPtBr} onClearFilters={() => undefined}>
        <ViewSettingsSection label="Organizado por">
          <DataTableColumnsSubmenu
            {...dataTableColumnsSubmenuPtBr}
            table={table}
          />
        </ViewSettingsSection>
      </ViewSettings>
    }
  />
)

const ignoreItem = () => undefined

interface ItemsTableProps extends DataTableControls {
  onOpen?: (item: CollectionItem) => void
}

function ItemsTable({
  bordered,
  density,
  description,
  empty,
  emptyMessage,
  footer,
  loading,
  loadingCell,
  loadingLines,
  onOpen = ignoreItem,
  pagination,
  resizable,
  rowClick,
  selectedRow,
  selection,
}: Readonly<ItemsTableProps>): ReactElement {
  const columns = useMemo(
    () => itemColumns({ description, footer, selection }),
    [description, footer, selection],
  )
  const { table } = useDataTable<CollectionItem>({
    columns,
    data: empty ? [] : [...collectionItems],
    enableColumnResizing: resizable,
    enablePagination: pagination,
    enableRowSelection: selection,
    getRowId: (item) => item.id,
    pageSize: ITEM_PAGE_SIZE,
    ...(selectedRow
      ? { tableOptions: { initialState: { rowSelection: { 'item-2': true } } } }
      : {}),
  })
  const onRowOpen = useCallback<
    NonNullable<DataTableProps<CollectionItem>['onRowOpen']>
  >((row) => onOpen(row.original), [onOpen])

  return (
    <div className="flex min-w-0 flex-col gap-2">
      <DataTable<CollectionItem>
        {...dataTablePtBr}
        aria-label="Itens da coleção"
        bordered={bordered}
        defaultAggregations={footer ? { hours: 'sum', title: 'count' } : {}}
        density={density}
        emptyMessage={emptyMessage}
        loading={loading}
        loadingAnatomy={{ cell: loadingCell, lines: loadingLines }}
        loadingCount={pagination ? ITEM_PAGE_SIZE : collectionItems.length}
        table={table}
        {...(rowClick
          ? {
              getRowOpenLabel: (row: { original: CollectionItem }) =>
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

export const ComposedDataTable = (props: Readonly<ItemsTableProps>) => (
  <ItemsTable
    {...props}
    key={[props.selectedRow, props.footer, props.selection].join()}
  />
)

const taskRowAnatomy: DataTableRowSkeletonAnatomy = {
  cell: 'control',
  lines: 2,
}

const ignoreTask = () => undefined

export function TasksTable({
  canOpen,
  loading = false,
  onOpen = ignoreTask,
}: Readonly<{
  canOpen?: (task: Task) => boolean
  loading?: boolean
  onOpen?: (task: Task) => void
}>): ReactElement {
  const { tasks, updateTask } = useTasks(initialTasks)
  const columns = useMemo(
    () => createDataTableColumns(updateTask),
    [updateTask],
  )
  const onRowOpen = useCallback<NonNullable<DataTableProps<Task>['onRowOpen']>>(
    (row) => onOpen(row.original),
    [onOpen],
  )
  const { table } = useDataTable<Task>({
    columns,
    data: tasks,
    enablePagination: true,
    enableRowSelection: true,
    getRowId: (task) => task.id,
    pageSize: TASK_PAGE_SIZE,
  })

  return (
    <div className="flex min-w-0 flex-col gap-2">
      <ColumnsToolbar table={table} />
      <DataTable
        {...dataTablePtBr}
        aria-label="Tarefas do lançamento"
        defaultAggregations={taskTableAggregations}
        emptyMessage="Nenhuma tarefa para exibir."
        getRowCanOpen={canOpen ? (row) => canOpen(row.original) : undefined}
        getRowOpenLabel={(row) => `Abrir ${row.original.title}`}
        loading={loading}
        loadingAnatomy={taskRowAnatomy}
        loadingCount={TASK_PAGE_SIZE}
        onRowOpen={onRowOpen}
        table={table}
      />
      {loading ? null : (
        <DataGridPagination {...dataGridPaginationPtBr} table={table} />
      )}
    </div>
  )
}

export interface Account {
  arr: number
  id: string
  name: string
  region: string
}

export const accounts: Account[] = [
  { arr: 120, id: 'a1', name: 'Acme', region: 'americas' },
  { arr: 80, id: 'a2', name: 'Globex', region: 'americas' },
  { arr: 60, id: 'a3', name: 'Initech', region: 'europe' },
  { arr: 40, id: 'a4', name: 'Umbrella', region: 'europe' },
  { arr: 30, id: 'a5', name: 'Hooli', region: 'asia' },
]

const regionLabels: Record<string, string> = {
  americas: 'América',
  asia: 'Ásia',
  europe: 'Europa',
}

export const groupsColumns: DataTableColumnDef<Account>[] = [
  { accessorKey: 'name', header: 'Conta', meta: { label: 'Conta' } },
  {
    accessorKey: 'arr',
    header: 'ARR',
    meta: { align: 'end', label: 'ARR' },
  },
]

export const accountRegions = ['americas', 'europe', 'asia'] as const

export const regionOf = (account: Account) => account.region

export const regionLabel = (region: string) => regionLabels[region] ?? region

const renderSubtotal = ({
  column,
  rows,
}: DataTableGroupCellContext<Account>) =>
  column.id === 'arr' ? (
    <span data-testid="subtotal">
      {rows.reduce((total, row) => total + row.original.arr, 0)}
    </span>
  ) : null

const groupToggleLabel = (group: string, collapsed: boolean) =>
  collapsed ? `Mostrar ${group}` : `Ocultar ${group}`

const regionIcons: Record<string, ReactElement> = {
  americas: <GlobeHemisphereWestIcon aria-hidden="true" />,
  asia: <GlobeHemisphereEastIcon aria-hidden="true" />,
  europe: <GlobeIcon aria-hidden="true" />,
}

const regionIcon = (region: string) => regionIcons[region]

export function AccountsTable({
  groupIcon = false,
  subtotals = false,
}: Readonly<{ groupIcon?: boolean; subtotals?: boolean }>) {
  const { table } = useDataTable<Account>({
    columns: groupsColumns,
    data: accounts,
    getRowId: (account) => account.id,
  })

  return (
    <DataTable
      {...dataTablePtBr}
      aria-label="Contas por região"
      getGroupLabel={regionLabel}
      {...(groupIcon ? { getGroupIcon: regionIcon } : {})}
      getGroupToggleLabel={groupToggleLabel}
      getRowGroup={regionOf}
      table={table}
      {...(subtotals ? { renderGroupCell: renderSubtotal } : {})}
    />
  )
}
