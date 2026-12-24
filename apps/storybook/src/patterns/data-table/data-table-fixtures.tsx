import {
  GlobeHemisphereEastIcon,
  GlobeHemisphereWestIcon,
  GlobeIcon,
} from '@phosphor-icons/react'
import type { Decorator } from '@storybook/react-vite'
import type { SortingState } from '@tanstack/react-table'
import {
  ActionBar,
  type CollectionDensity,
  CollectionToolbar,
  createDataGridConditionFilterFn,
  createDataTableRowDragColumn,
  createDataTableSelectColumn,
  type DataGridCondition,
  DataGridConditionFilters,
  DataGridDensitySubmenu,
  DataGridPagination,
  DataGridSortSubmenu,
  DataTable,
  type DataTableCellValueChange,
  type DataTableColumnDef,
  type DataTableColumnMeta,
  DataTableColumnsSubmenu,
  DataTableDescription,
  DataTableExpandToggle,
  type DataTableFeatures,
  type DataTableGroupCellContext,
  type DataTableProps,
  type DataTableRowDragAnnouncements,
  type DataTableRowMove,
  type DataTableRowSkeletonAnatomy,
  type DataTableTable,
  DataTableTitle,
  DataTableTitleCell,
  useDataTable,
  ViewSettings,
  ViewSettingsSection,
} from '@tc96/patterns'
import { Button } from '@tc96/primitives/button'
import { Checkbox } from '@tc96/primitives/checkbox'
import {
  type ReactElement,
  useCallback,
  useEffect,
  useMemo,
  useState,
} from 'react'
import { sleep } from '../../test-utils/sleep'
import { actionBarPtBr } from '../../vocabulary/pt-br/patterns/action-bar.ts'
import {
  collectionToolbarPtBr,
  viewSettingsPtBr,
} from '../../vocabulary/pt-br/patterns/collection.ts'
import {
  dataGridDensitySubmenuPtBr,
  dataGridPaginationPtBr,
  dataGridSortSubmenuPtBr,
} from '../../vocabulary/pt-br/patterns/data-grid.ts'
import {
  dataTableColumnsSubmenuPtBr,
  dataTablePtBr,
} from '../../vocabulary/pt-br/patterns/data-table.ts'
import { propertyLabels } from '../../vocabulary/pt-br/vocabulary.ts'
import { DescriptionSegments } from '../collection/fixtures/description-segments'
import {
  AssigneeField,
  createDataTableColumns,
  DueField,
  EstimateField,
  PriorityField,
  StatusField,
  taskTableAggregations,
  type UpdateTask,
} from '../collection/fixtures/task-fields'
import { useTasks } from '../collection/fixtures/task-renderers'
import { initialTasks, type Task } from '../collection/fixtures/tasks'
import {
  conditionLabels,
  operatorLabels,
} from '../data-grid/data-grid-table-blocks.tsx'

export interface DataTableStoryArgs {
  bordered?: boolean
  density?: CollectionDensity
  description?: boolean
  empty?: boolean
  emptyMessage: string
  footer?: boolean
  loading?: boolean
  pagination?: boolean
  resizable?: boolean
  selectedRow?: boolean
  selection: boolean
}

export const dataTableArgs: DataTableStoryArgs = {
  emptyMessage: 'Nenhuma tarefa para exibir.',
  selection: true,
}

export const DataTableCanvas: Decorator = (Story) => (
  <div className="w-[calc(100vw-2rem)] max-w-[1280px] p-4">
    <Story />
  </div>
)

export const TASK_PAGE_SIZE = 5

export const LOAD_DELAY = 2000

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
  description?: boolean
  footer?: boolean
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

function TasksOverview({
  bordered,
  density,
  description,
  empty,
  emptyMessage,
  footer,
  loading,
  pagination,
  resizable,
  selectedRow,
  selection,
}: Readonly<DataTableStoryArgs>): ReactElement {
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
    pageSize: TASK_PAGE_SIZE,
    ...(selectedRow
      ? {
          tableOptions: {
            initialState: { rowSelection: { [secondTaskId]: true } },
          },
        }
      : {}),
  })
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
        loadingCount={pagination ? TASK_PAGE_SIZE : tasks.length}
        table={table}
        getRowOpenLabel={(row) => `Abrir ${row.original.title}`}
        onRowOpen={ignoreTask}
      />
      {pagination && !loading ? (
        <DataGridPagination {...dataGridPaginationPtBr} table={table} />
      ) : null}
    </div>
  )
}

export const ComposedDataTable = (props: Readonly<DataTableStoryArgs>) => (
  <TasksOverview
    {...props}
    key={[props.selectedRow, props.footer, props.selection].join()}
  />
)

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

const taskRowAnatomy: DataTableRowSkeletonAnatomy = {
  cell: 'control',
  lines: 2,
}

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

interface Account {
  arr: number
  id: string
  name: string
  region: string
}

const accounts: Account[] = [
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

const groupsColumns: DataTableColumnDef<Account>[] = [
  { accessorKey: 'name', header: 'Conta', meta: { label: 'Conta' } },
  {
    accessorKey: 'arr',
    header: 'ARR',
    meta: { align: 'end', label: 'ARR' },
  },
]

const accountRegions = ['americas', 'europe', 'asia'] as const

const regionOf = (account: Account) => account.region

const regionLabel = (region: string) => regionLabels[region] ?? region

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

export function LoadingTasksTable() {
  const [loading, setIsLoading] = useState(true)

  useEffect(() => {
    let active = true
    sleep(LOAD_DELAY).then(() => {
      if (active) setIsLoading(false)
    })
    return () => {
      active = false
    }
  }, [])

  return <TasksTable loading={loading} />
}

interface Invoice {
  amount: number
  id: string
  customer: string
}

const invoices: Invoice[] = [
  { amount: 1200, customer: 'Acme', id: 'i1' },
  { amount: 80, customer: 'Globex', id: 'i2' },
]

const invoiceColumns: DataTableColumnDef<Invoice>[] = [
  { accessorKey: 'customer', header: 'Cliente', meta: { label: 'Cliente' } },
  {
    accessorKey: 'amount',
    cell: ({ row }) => (
      <div className="flex gap-1">
        <span>R$</span>
        <span data-testid="amount">{row.original.amount}</span>
      </div>
    ),
    header: 'Valor',
    meta: { align: 'end', label: 'Valor' },
  },
]

export function InvoicesTable() {
  const { table } = useDataTable<Invoice>({
    columns: invoiceColumns,
    data: invoices,
    getRowId: (invoice) => invoice.id,
  })

  return <DataTable {...dataTablePtBr} aria-label="Faturas" table={table} />
}

interface Transaction {
  amount: number
  id: string
  memo: string
}

export const LEDGER_PAGE_SIZE = 25

const transactionsFrom = (start: number, count: number): Transaction[] =>
  Array.from({ length: count }, (_, index) => ({
    amount: (start + index) * 10,
    id: `tx-${start + index + 1}`,
    memo: `Lançamento ${start + index + 1}`,
  }))

const columns: DataTableColumnDef<Transaction>[] = [
  { accessorKey: 'memo', header: 'Descrição' },
  { accessorKey: 'amount', header: 'Valor' },
]

export function LedgerTable({
  initialCount = LEDGER_PAGE_SIZE,
  loadMore = false,
  loadingMore = false,
  onEndReached,
}: Readonly<{
  initialCount?: number
  loadMore?: boolean
  loadingMore?: boolean
  onEndReached?: () => void
}>) {
  const [data, setData] = useState(() => transactionsFrom(0, initialCount))
  const [loading, setLoading] = useState(false)
  const { table } = useDataTable<Transaction>({
    columns,
    data,
    getRowId: (transaction) => transaction.id,
  })

  const handleEndReached = () => {
    onEndReached?.()
    if (!loadMore) return
    setLoading(true)
    sleep(150).then(() => {
      setData((current) => [
        ...current,
        ...transactionsFrom(current.length, LEDGER_PAGE_SIZE),
      ])
      setLoading(false)
    })
  }

  return (
    <div className="flex h-80 flex-col">
      <DataTable<Transaction>
        {...dataTablePtBr}
        aria-label="Extrato"
        loadingMore={loadingMore || loading}
        onEndReached={handleEndReached}
        table={table}
      />
    </div>
  )
}

interface QueueTask {
  id: string
  status: string
  subtasks?: QueueTask[]
  title: string
}

const queue: QueueTask[] = [
  {
    id: 'T-1',
    status: 'Em andamento',
    subtasks: [
      { id: 'T-1a', status: 'Concluída', title: 'Revisar o contrato' },
      { id: 'T-1b', status: 'A fazer', title: 'Coletar as assinaturas' },
    ],
    title: 'Fechar o contrato de Atlas',
  },
  { id: 'T-2', status: 'A fazer', title: 'Atualizar o painel de renovações' },
  {
    id: 'T-3',
    status: 'A fazer',
    subtasks: [{ id: 'T-3a', status: 'A fazer', title: 'Mapear os riscos' }],
    title: 'Planejar o trimestre',
  },
  { id: 'T-4', status: 'Concluída', title: 'Enviar o resumo semanal' },
]

const expandingColumns: DataTableColumnDef<QueueTask>[] = [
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

const subtasksOf = (task: QueueTask) => task.subtasks

export function QueueTable({
  expanded,
  onExpandedChange,
  pageSize,
}: Readonly<{
  expanded?: Record<string, boolean>
  onExpandedChange?: (expanded: unknown) => void
  pageSize?: number
}>) {
  const { table } = useDataTable<QueueTask>({
    columns: expandingColumns,
    data: queue,
    enableExpanding: true,
    enablePagination: pageSize !== undefined,
    getRowId: (task) => task.id,
    getSubRows: subtasksOf,
    pageSize,
    ...(expanded ? { expanded } : {}),
    ...(onExpandedChange ? { onExpandedChange } : {}),
  })

  return (
    <DataTable {...dataTablePtBr} aria-label="Fila de tarefas" table={table} />
  )
}

export function ControlledQueueTable({
  onExpandedChange,
}: Readonly<{ onExpandedChange: (expanded: unknown) => void }>) {
  const [expanded, setExpanded] = useState<Record<string, boolean>>({
    'T-3': true,
  })
  return (
    <QueueTable
      expanded={expanded}
      onExpandedChange={(next) => {
        onExpandedChange(next)
        setExpanded(next as Record<string, boolean>)
      }}
    />
  )
}

export function SwappableSubRowsTable() {
  const [withSubTasks, setWithSubTasks] = useState(true)
  const getSubRows = useCallback(
    (task: QueueTask) => (withSubTasks ? task.subtasks : undefined),
    [withSubTasks],
  )
  const { table } = useDataTable<QueueTask>({
    columns: expandingColumns,
    data: queue,
    enableExpanding: true,
    getRowId: (task) => task.id,
    getSubRows,
  })

  return (
    <>
      <Button onClick={() => setWithSubTasks(false)} type="button">
        Remover subtarefas
      </Button>
      <DataTable
        {...dataTablePtBr}
        aria-label="Fila de tarefas"
        table={table}
      />
    </>
  )
}

export function CollapseAllAccounts({
  onCollapsedChange,
}: Readonly<{
  onCollapsedChange: (groups: readonly string[]) => void
}>) {
  const [collapsed, setCollapsed] = useState<readonly string[]>([])
  const { table } = useDataTable<Account>({
    columns: groupsColumns,
    data: accounts,
    getRowId: (account) => account.id,
  })
  const allCollapsed = collapsed.length === accountRegions.length

  return (
    <div className="flex flex-col gap-2">
      <Button
        className="self-start"
        onClick={() => setCollapsed(allCollapsed ? [] : accountRegions)}
        size="sm"
        variant="outline"
      >
        {allCollapsed ? 'Expandir todos' : 'Recolher todos'}
      </Button>
      <DataTable
        {...dataTablePtBr}
        aria-label="Contas por região"
        collapsedGroupIds={collapsed}
        getGroupLabel={regionLabel}
        getRowGroup={regionOf}
        onCollapsedGroupIdsChange={(next) => {
          onCollapsedChange(next)
          setCollapsed(next)
        }}
        table={table}
      />
    </div>
  )
}

interface RoutingRule {
  id: string
  name: string
  team: string
}

const initialRules: RoutingRule[] = [
  { id: 'r1', name: 'Clientes enterprise', team: 'Contas' },
  { id: 'r2', name: 'Pedidos de reembolso', team: 'Financeiro' },
  { id: 'r3', name: 'Falhas de integração', team: 'Suporte' },
  { id: 'r4', name: 'Demais solicitações', team: 'Suporte' },
]

const rowReorderColumns: DataTableColumnDef<RoutingRule>[] = [
  createDataTableRowDragColumn<RoutingRule>({
    getHandleLabel: (rule) => `Arrastar para reordenar a regra ${rule.name}`,
    headerLabel: 'Reordenar',
  }),
  { accessorKey: 'name', header: 'Regra' },
  { accessorKey: 'team', header: 'Equipe' },
]

const announcements: DataTableRowDragAnnouncements = {
  end: ({ canceled, rowId, toIndex }) =>
    canceled
      ? `Movimento da linha ${rowId} cancelado`
      : `Linha ${rowId} solta na posição ${toIndex + 1}`,
  instructions:
    'Pressione espaço para pegar a linha, use as setas para mover e espaço para soltar.',
  start: ({ index, rowCount, rowId }) =>
    `Linha ${rowId} pega na posição ${index + 1} de ${rowCount}`,
}

const arrayMove = <T,>(items: T[], from: number, to: number) => {
  const next = [...items]
  const [moved] = next.splice(from, 1)
  if (moved !== undefined) next.splice(to, 0, moved)
  return next
}

export function RulesTable({
  grouped = false,
  onMove,
  sorted = false,
}: Readonly<{
  grouped?: boolean
  onMove?: (move: DataTableRowMove) => void
  sorted?: boolean
}>) {
  const [rules, setRules] = useState(initialRules)
  const { table } = useDataTable<RoutingRule>({
    columns: rowReorderColumns,
    data: rules,
    getRowId: (rule) => rule.id,
    ...(sorted
      ? {
          tableOptions: {
            initialState: { sorting: [{ desc: false, id: 'name' }] },
          },
        }
      : {}),
  })

  return (
    <DataTable<RoutingRule>
      {...dataTablePtBr}
      aria-label="Regras de roteamento"
      onRowMove={(move) => {
        onMove?.(move)
        setRules((current) => arrayMove(current, move.fromIndex, move.toIndex))
      }}
      rowDragAnnouncements={announcements}
      table={table}
      {...(grouped ? { getRowGroup: (rule: RoutingRule) => rule.team } : {})}
    />
  )
}

interface Member {
  id: string
  name: string
  role: string
  seats: number
}

const members: Member[] = [
  { id: 'm1', name: 'Ana Lima', role: 'admin', seats: 3 },
  { id: 'm2', name: 'Bruno Melo', role: 'editor', seats: 1 },
  { id: 'm3', name: 'Carla Dias', role: 'admin', seats: 2 },
  { id: 'm4', name: 'Diego Rocha', role: 'leitor', seats: 1 },
]

const memberColumns: DataTableColumnDef<Member>[] = [
  createDataTableSelectColumn<Member>({
    getRowLabel: (member) => `Selecionar ${member.name}`,
    selectAllLabel: 'Selecionar todos os membros',
  }),
  { accessorKey: 'name', header: 'Nome', meta: { label: 'Nome' } },
  { accessorKey: 'role', header: 'Papel', meta: { label: 'Papel' } },
  {
    accessorKey: 'seats',
    header: 'Licenças',
    meta: { align: 'end', label: 'Licenças' },
  },
]

function MembersToolbar({
  table,
}: Readonly<{ table: DataTableTable<Member> }>) {
  return (
    <CollectionToolbar
      {...collectionToolbarPtBr}
      right={
        <ViewSettings {...viewSettingsPtBr} onClearFilters={() => undefined}>
          <ViewSettingsSection label="Organizado por">
            <DataGridSortSubmenu {...dataGridSortSubmenuPtBr} table={table} />
            <DataGridDensitySubmenu
              {...dataGridDensitySubmenuPtBr}
              table={table}
            />
            <DataTableColumnsSubmenu
              {...dataTableColumnsSubmenuPtBr}
              table={table}
            />
          </ViewSettingsSection>
        </ViewSettings>
      }
    />
  )
}

export interface MembersTableProps {
  onColumnVisibilityChange?: (visibility: Record<string, boolean>) => void
  onDensityChange?: (density: CollectionDensity) => void
  onSortingChange?: (sorting: SortingState) => void
}

export function MembersTable({
  onColumnVisibilityChange,
  onDensityChange,
  onSortingChange,
}: Readonly<MembersTableProps>) {
  const [sorting, setSorting] = useState<SortingState>([])
  const [density, setDensity] = useState<CollectionDensity>('medium')
  const { table } = useDataTable<Member>({
    columns: memberColumns,
    data: members,
    density,
    enableRowSelection: true,
    enableSorting: true,
    getRowId: (member) => member.id,
    onColumnVisibilityChange,
    onDensityChange: (next) => {
      onDensityChange?.(next)
      setDensity(next)
    },
    onSortingChange: (next) => {
      onSortingChange?.(next)
      setSorting(next)
    },
    sorting,
  })

  return (
    <div className="flex flex-col gap-2">
      <MembersToolbar table={table} />
      <DataTable<Member>
        {...dataTablePtBr}
        aria-label="Membros"
        selectionActions={({ clearSelection, selectedCount, selectedRows }) => (
          <ActionBar
            {...actionBarPtBr}
            actions={[{ items: [{ label: 'Arquivar' }] }]}
            clearSelectionLabel="Limpar seleção"
            onClearSelection={clearSelection}
            selectedCount={selectedCount}
            selectedRows={selectedRows}
          />
        )}
        table={table}
      />
    </div>
  )
}

const memberFields = [
  {
    columnId: 'role',
    kind: 'option' as const,
    label: 'Papel',
    options: [
      { label: 'Administrador', value: 'admin' },
      { label: 'Editor', value: 'editor' },
      { label: 'Leitor', value: 'leitor' },
    ],
  },
]

export function FilteredMembersTable() {
  const [conditions, setConditions] = useState<DataGridCondition[]>([
    { columnId: 'role', id: 'c1', operator: 'is', value: ['admin'] },
  ])
  const filterFn = useMemo(
    () =>
      createDataGridConditionFilterFn<Member, DataTableFeatures>(memberFields),
    [],
  )
  const { table } = useDataTable<Member>({
    columns: memberColumns,
    data: members,
    getRowId: (member) => member.id,
    tableOptions: {
      globalFilterFn: filterFn,
      initialState: { globalFilter: conditions },
    },
  })
  const onConditionsChange = useCallback(
    (next: DataGridCondition[]) => {
      setConditions(next)
      table.setGlobalFilter(next.length ? next : '')
    },
    [table],
  )

  return (
    <div className="flex flex-col gap-2">
      <DataGridConditionFilters
        conditions={conditions}
        fields={memberFields}
        labels={conditionLabels}
        onConditionsChange={onConditionsChange}
        operatorLabels={operatorLabels}
      />
      <DataTable<Member>
        {...dataTablePtBr}
        aria-label="Membros"
        table={table}
      />
    </div>
  )
}

interface Product {
  id: string
  name: string
  price: number
}

export const PRICE_MESSAGE = 'O preço não pode ser negativo.'

const productColumns: DataTableColumnDef<Product>[] = [
  {
    accessorKey: 'name',
    header: 'Produto',
    meta: {
      editable: true,
      getCellLabel: (column, value) => `Editar ${column}, ${value}`,
      label: 'Produto',
    } satisfies DataTableColumnMeta<Product>,
  },
  {
    accessorKey: 'price',
    header: 'Preço',
    meta: {
      align: 'end',
      editable: true,
      formatValue: (value) => `R$ ${value}`,
      label: 'Preço',
      validate: (value) => (Number(value) < 0 ? PRICE_MESSAGE : undefined),
      variant: 'number',
    } satisfies DataTableColumnMeta<Product>,
  },
]

export function InventoryTable({
  onCellValueChange,
}: Readonly<{
  onCellValueChange: (change: DataTableCellValueChange) => void
}>) {
  const [products, setProducts] = useState<Product[]>([
    { id: 'p1', name: 'Caderno', price: 10 },
    { id: 'p2', name: 'Caneta', price: 3 },
  ])
  const { table } = useDataTable<Product>({
    columns: productColumns,
    data: products,
    getRowId: (product) => product.id,
    onCellValueChange: (change: DataTableCellValueChange) => {
      onCellValueChange(change)
      setProducts((current) =>
        current.map((product) =>
          product.id === change.rowId
            ? {
                ...product,
                [change.columnId]:
                  change.columnId === 'price'
                    ? Number(change.value)
                    : change.value,
              }
            : product,
        ),
      )
    },
  })

  return (
    <DataTable<Product> {...dataTablePtBr} aria-label="Estoque" table={table} />
  )
}
