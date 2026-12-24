import {
  ArchiveIcon,
  PaperPlaneRightIcon,
  TrashIcon,
  UserIcon,
} from '@phosphor-icons/react'
import type { Decorator } from '@storybook/react-vite'
import {
  ActionBar,
  type CollectionDensity,
  createDataGridConditionFilterFn,
  createRowDragColumn,
  createSelectColumn,
  DataGrid,
  type DataGridCellValueChange,
  type DataGridColumnDef,
  type DataGridCondition,
  type DataGridConditionFilterField,
  type DataGridConditionFilterLabels,
  DataGridConditionFilters,
  type DataGridConditionOperator,
  DataGridExpandToggle,
  type DataGridGroupCellContext,
  DataGridPagination,
  type DataGridRowDragAnnouncements,
  type DataGridRowMove,
  type DataGridSelectOption,
  useDataGrid,
} from '@tc96/patterns'
import { Button } from '@tc96/primitives/button'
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
  dataGridPaginationPtBr,
  dataGridPtBr,
  dataGridSelectColumnPtBr,
} from '../../vocabulary/pt-br/patterns/data-grid.ts'
import {
  propertyLabels,
  viewSettingsLabels,
} from '../../vocabulary/pt-br/vocabulary.ts'
import {
  type CollectionItem,
  collectionItems,
  itemPriorityOptions,
  itemStatusOptions,
} from '../collection/fixtures/default-collection'
import { createDataGridColumns } from '../collection/fixtures/task-fields'
import { useTasks } from '../collection/fixtures/task-renderers'
import { initialTasks, people, type Task } from '../collection/fixtures/tasks'

export interface DataGridStoryArgs {
  addRow?: boolean
  density?: CollectionDensity
  empty?: boolean
  emptyMessage: string
  fillColumn?: boolean
  grouped?: boolean
  loading?: boolean
  loadingCell: 'control' | 'text'
  pagination: boolean
  selectedRow?: boolean
  selection: boolean
  selectionActions: boolean
}

export const dataGridArgs: DataGridStoryArgs = {
  emptyMessage: 'Nenhum item para exibir.',
  loadingCell: 'control',
  pagination: true,
  selection: true,
  selectionActions: true,
}

export const dataGridArgTypes = {
  addRow: { control: 'boolean' },
  density: {
    control: 'inline-radio',
    options: ['compact', 'medium', 'comfortable'],
  },
  fillColumn: { control: 'boolean' },
  grouped: { control: 'boolean' },
  loadingCell: { control: 'inline-radio', options: ['text', 'control'] },
} as const

export const dataGridParameters = {
  controls: { exclude: ['empty', 'loading', 'selectedRow'] },
}

export const DataGridCanvas: Decorator = (Story) => (
  <div className="w-[calc(100vw-2rem)] max-w-[1280px] p-4">
    <Story />
  </div>
)

interface GridItem extends CollectionItem {
  due: string
}

const toSelectOptions = (
  options: readonly DataGridSelectOption[],
): DataGridSelectOption[] =>
  options.map(({ label, value }) => ({ label, value }))

const itemStatusSelectOptions = toSelectOptions(itemStatusOptions)

const itemPrioritySelectOptions = toSelectOptions(itemPriorityOptions)

export const gridItems: readonly GridItem[] = collectionItems.map((item) => ({
  ...item,
  due: item.day,
}))

const GRID_PAGE_SIZE = 5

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
    {...actionBarPtBr}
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
      meta: { grow: true, label: 'Item', type: 'title' },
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
        checkedLabel: 'Marcado',
        label: 'Faturável',
        type: 'checkbox',
        uncheckedLabel: 'Desmarcado',
        variant: 'checkbox',
      },
      size: 120,
    },
  ]
  return selection
    ? [createSelectColumn<GridItem>(dataGridSelectColumnPtBr), ...columns]
    : columns
}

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
}: Readonly<DataGridStoryArgs>): ReactElement {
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
      <DataGrid<GridItem>
        {...dataGridPtBr}
        aria-label="Itens da coleção"
        emptyMessage={emptyMessage}
        loading={loading}
        loadingAnatomy={{ cell: loadingCell }}
        loadingCount={pagination ? GRID_PAGE_SIZE : gridItems.length}
        table={table}
        {...(fillColumn === false ? { fillColumn } : {})}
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

export const ComposedDataGrid = (props: Readonly<DataGridStoryArgs>) => (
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
  grouped = false,
  loading = false,
}: Readonly<{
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
      {...dataGridPtBr}
      aria-label="Tarefas do lançamento"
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

export const LOAD_DELAY = 2000

export function LoadingTasksGrid() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let active = true
    sleep(LOAD_DELAY).then(() => {
      if (active) setLoading(false)
    })
    return () => {
      active = false
    }
  }, [])

  return <TasksGrid loading={loading} />
}

interface RenewalRecord {
  account: string
  id: string
  owner: string
  renewal: string
  risk: string
  segment: string
  stage: string
}

const renewalRecords: RenewalRecord[] = [
  {
    account: 'Acme Corp',
    id: 'R-1',
    owner: 'Ana Lima',
    renewal: '2026-12-10',
    risk: 'high',
    segment: 'enterprise',
    stage: 'negotiation',
  },
  {
    account: 'Globex',
    id: 'R-2',
    owner: 'Bruno Reis',
    renewal: '2026-12-20',
    risk: 'medium',
    segment: 'mid-market',
    stage: 'proposal',
  },
  {
    account: 'Initech',
    id: 'R-3',
    owner: 'Carla Souza',
    renewal: '2027-01-15',
    risk: 'low',
    segment: 'smb',
    stage: 'discovery',
  },
  {
    account: 'Umbrella',
    id: 'R-4',
    owner: 'Ana Lima',
    renewal: '2027-02-01',
    risk: 'high',
    segment: 'enterprise',
    stage: 'proposal',
  },
  {
    account: 'Hooli',
    id: 'R-5',
    owner: 'Bruno Reis',
    renewal: '2027-02-18',
    risk: 'low',
    segment: 'mid-market',
    stage: 'negotiation',
  },
  {
    account: 'Stark Labs',
    id: 'R-6',
    owner: 'Carla Souza',
    renewal: '2026-11-30',
    risk: 'low',
    segment: 'enterprise',
    stage: 'closed',
  },
  {
    account: 'Wayne Co',
    id: 'R-7',
    owner: 'Ana Lima',
    renewal: '2027-03-05',
    risk: 'medium',
    segment: 'smb',
    stage: 'negotiation',
  },
  {
    account: 'Soylent',
    id: 'R-8',
    owner: 'Bruno Reis',
    renewal: '2027-03-22',
    risk: 'high',
    segment: 'smb',
    stage: 'discovery',
  },
]

const segmentOptions = [
  { label: 'Enterprise', value: 'enterprise' },
  { label: 'Mid-market', value: 'mid-market' },
  { label: 'SMB', value: 'smb' },
]
const stageOptions = [
  { label: 'Descoberta', value: 'discovery' },
  { label: 'Proposta', value: 'proposal' },
  { label: 'Negociação', value: 'negotiation' },
  { label: 'Fechado', value: 'closed' },
]
const riskOptions = [
  { label: 'Baixo', value: 'low' },
  { label: 'Médio', value: 'medium' },
  { label: 'Alto', value: 'high' },
]
const ownerOptions = [
  { label: 'Ana Lima', value: 'Ana Lima' },
  { label: 'Bruno Reis', value: 'Bruno Reis' },
  { label: 'Carla Souza', value: 'Carla Souza' },
]

const renewalFields: DataGridConditionFilterField[] = [
  {
    columnId: 'account',
    icon: <UserIcon aria-hidden="true" />,
    kind: 'text',
    label: 'Conta',
  },
  {
    columnId: 'segment',
    kind: 'option',
    label: 'Segmento',
    options: segmentOptions,
  },
  {
    columnId: 'stage',
    kind: 'option',
    label: propertyLabels.stage,
    options: stageOptions,
  },
  { columnId: 'risk', kind: 'option', label: 'Risco', options: riskOptions },
  { columnId: 'renewal', kind: 'date', label: 'Janela de renovação' },
  {
    columnId: 'owner',
    kind: 'option',
    label: propertyLabels.owner,
    options: ownerOptions,
  },
]

const renewalColumns: DataGridColumnDef<RenewalRecord>[] = [
  {
    accessorKey: 'account',
    header: 'Conta',
    meta: { label: 'Conta', type: 'title' },
    size: 180,
  },
  {
    accessorKey: 'segment',
    header: 'Segmento',
    meta: { label: 'Segmento', options: segmentOptions, variant: 'badge' },
    size: 140,
  },
  {
    accessorKey: 'stage',
    header: propertyLabels.stage,
    meta: {
      label: propertyLabels.stage,
      options: stageOptions,
      variant: 'badge',
    },
    size: 140,
  },
  {
    accessorKey: 'risk',
    header: 'Risco',
    meta: { label: 'Risco', options: riskOptions, variant: 'badge' },
    size: 110,
  },
  {
    accessorKey: 'renewal',
    header: 'Renovação',
    meta: { label: 'Renovação', type: 'date', variant: 'date' },
    size: 130,
  },
  {
    accessorKey: 'owner',
    header: propertyLabels.owner,
    meta: { label: propertyLabels.owner, type: 'person' },
    size: 150,
  },
]

export const conditionLabels: DataGridConditionFilterLabels = {
  addFilter: 'Filtros',
  clearFilters: viewSettingsLabels.clearFilters,
  condition: (field) => `Filtro: ${field}`,
  conditionActions: (field) => `Ações do filtro ${field}`,
  editValue: (field) => `Valor de ${field}`,
  noFields: 'Nenhum campo encontrado.',
  noValue: 'Escolher valor',
  rangeFrom: 'De',
  rangeSeparator: 'e',
  rangeTo: 'Até',
  removeCondition: 'Remover filtro',
  searchFields: 'Buscar campo',
  valuePlaceholder: 'Digite um valor',
}

export const operatorLabels: Record<DataGridConditionOperator, string> = {
  after: 'depois de',
  before: 'antes de',
  between: 'entre',
  contains: 'contém',
  eq: 'igual a',
  gt: 'maior que',
  is: 'é',
  'is-any-of': 'é um de',
  'is-not': 'não é',
  lt: 'menor que',
}

export function RenewalsGrid({
  initialConditions = [],
}: Readonly<{
  initialConditions?: readonly DataGridCondition[]
}>): ReactElement {
  const [conditions, setConditions] = useState(initialConditions)
  const filterFn = useMemo(
    () => createDataGridConditionFilterFn<RenewalRecord>(renewalFields),
    [],
  )
  const { table } = useDataGrid<RenewalRecord>({
    columns: renewalColumns,
    data: renewalRecords,
    getRowId: (record) => record.id,
    tableOptions: {
      globalFilterFn: filterFn,
      initialState: {
        globalFilter: initialConditions.length ? initialConditions : undefined,
      },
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
    <div className="flex min-w-0 flex-col gap-3">
      <DataGridConditionFilters
        conditions={conditions}
        fields={renewalFields}
        labels={conditionLabels}
        onConditionsChange={onConditionsChange}
        operatorLabels={operatorLabels}
      />
      <DataGrid<RenewalRecord>
        {...dataGridPtBr}
        aria-label="Renovações"
        emptyMessage="Nenhuma renovação encontrada."
        table={table}
      />
    </div>
  )
}

interface InventoryRecord {
  id: string
  name: string
  price: number
  sku: string
}

const inventoryRecords: readonly InventoryRecord[] = [
  { id: 'INV-1', name: 'Teclado mecânico', price: 349.9, sku: 'KB-100' },
  { id: 'INV-2', name: 'Mouse sem fio', price: 129, sku: 'MS-210' },
  { id: 'INV-3', name: 'Monitor 27 polegadas', price: 1899, sku: 'MN-270' },
]

export const PRICE_NEGATIVE_MESSAGE = 'O preço não pode ser negativo.'
const SKU_REQUIRED_MESSAGE = 'O SKU é obrigatório.'

const NO_SERVER_ERRORS: Readonly<Record<string, string>> = {}

export function InventoryGrid({
  onCellValueChange,
  serverErrors = NO_SERVER_ERRORS,
}: Readonly<{
  onCellValueChange?: (change: DataGridCellValueChange) => void
  serverErrors?: Readonly<Record<string, string>>
}>): ReactElement {
  const [records, setRecords] = useState([...inventoryRecords])
  const columns = useMemo<DataGridColumnDef<InventoryRecord>[]>(
    () => [
      {
        accessorKey: 'name',
        header: 'Produto',
        meta: { label: 'Produto', type: 'title' },
        size: 220,
      },
      {
        accessorKey: 'sku',
        header: 'SKU',
        meta: {
          editable: true,
          getCellError: (row, columnId) =>
            serverErrors[`${row.id}:${columnId}`],
          label: 'SKU',
          validate: (value) =>
            value.trim() === '' ? SKU_REQUIRED_MESSAGE : undefined,
        },
        size: 140,
      },
      {
        accessorKey: 'price',
        header: 'Preço',
        meta: {
          align: 'end',
          editable: true,
          label: 'Preço',
          validate: (value) =>
            Number(value) < 0 ? PRICE_NEGATIVE_MESSAGE : undefined,
          variant: 'number',
        },
        size: 160,
      },
    ],
    [serverErrors],
  )
  const handleChange = useCallback(
    (change: DataGridCellValueChange) => {
      onCellValueChange?.(change)
      setRecords((current) =>
        current.map((record) =>
          record.id === change.rowId
            ? {
                ...record,
                [change.columnId]:
                  change.columnId === 'price'
                    ? Number(change.value)
                    : change.value,
              }
            : record,
        ),
      )
    },
    [onCellValueChange],
  )
  const { table } = useDataGrid<InventoryRecord>({
    columns,
    data: records,
    getRowId: (record) => record.id,
    onCellValueChange: handleChange,
  })

  return (
    <DataGrid<InventoryRecord>
      {...dataGridPtBr}
      aria-label="Estoque"
      fillColumn={false}
      table={table}
    />
  )
}

const PAGE_SIZE_OPTIONS = [3, 5, 8] as const

interface ItemRow {
  id: string
  owner: string
  title: string
}

const pagedRows: ItemRow[] = gridItems.map((item) => ({
  id: item.id,
  owner: item.owner,
  title: item.title,
}))

const pagedColumns: DataGridColumnDef<ItemRow>[] = [
  {
    accessorKey: 'title',
    header: 'Item',
    meta: { label: 'Item', type: 'title' },
    size: 240,
  },
  {
    accessorKey: 'owner',
    header: propertyLabels.owner,
    meta: { label: propertyLabels.owner, type: 'person' },
    size: 180,
  },
]

export function PageSizeGrid(): ReactElement {
  const { table } = useDataGrid<ItemRow>({
    columns: pagedColumns,
    data: pagedRows,
    enablePagination: true,
    getRowId: (item) => item.id,
    pageSize: 5,
  })

  return (
    <DataGrid<ItemRow>
      {...dataGridPtBr}
      aria-label="Itens"
      footer={
        <DataGridPagination
          {...dataGridPaginationPtBr}
          pageSizeLabel="Linhas por página"
          pageSizeOptions={PAGE_SIZE_OPTIONS}
          table={table}
        />
      }
      table={table}
    />
  )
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

const ledgerColumns: DataGridColumnDef<Transaction>[] = [
  {
    accessorKey: 'memo',
    header: 'Descrição',
    meta: { label: 'Descrição' },
    size: 260,
  },
  {
    accessorKey: 'amount',
    header: 'Valor',
    meta: { align: 'end', label: 'Valor', variant: 'number' },
    size: 140,
  },
]

export function LedgerGrid({
  endReachedThreshold,
  initialCount = LEDGER_PAGE_SIZE,
  loadMore = false,
  loadingMore = false,
  onEndReached,
  virtualize = false,
}: Readonly<{
  endReachedThreshold?: number
  initialCount?: number
  loadMore?: boolean
  loadingMore?: boolean
  onEndReached: () => void
  virtualize?: boolean
}>) {
  const [data, setData] = useState(() => transactionsFrom(0, initialCount))
  const [loading, setLoading] = useState(false)
  const { table } = useDataGrid<Transaction>({
    columns: ledgerColumns,
    data,
    getRowId: (transaction) => transaction.id,
  })

  const handleEndReached = () => {
    onEndReached()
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
    <DataGrid<Transaction>
      {...dataGridPtBr}
      aria-label="Extrato"
      loadingMore={loadingMore || loading}
      maxHeight={320}
      onEndReached={handleEndReached}
      table={table}
      virtualize={virtualize}
      {...(endReachedThreshold === undefined ? {} : { endReachedThreshold })}
    />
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

const expandingColumns: DataGridColumnDef<QueueTask>[] = [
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

const subtasksOf = (task: QueueTask) => task.subtasks

export function QueueGrid({
  expanded,
  onExpandedChange,
  pageSize,
}: Readonly<{
  expanded?: Record<string, boolean>
  onExpandedChange?: (expanded: unknown) => void
  pageSize?: number
}>) {
  const { table } = useDataGrid<QueueTask>({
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
    <DataGrid {...dataGridPtBr} aria-label="Fila de tarefas" table={table} />
  )
}

export function ControlledQueueGrid({
  onExpandedChange,
}: Readonly<{ onExpandedChange: (expanded: unknown) => void }>) {
  const [expanded, setExpanded] = useState<Record<string, boolean>>({
    'T-3': true,
  })
  return (
    <QueueGrid
      expanded={expanded}
      onExpandedChange={(next) => {
        onExpandedChange(next)
        setExpanded(next as Record<string, boolean>)
      }}
    />
  )
}

export function SwappableSubRowsGrid() {
  const [withSubTasks, setWithSubTasks] = useState(true)
  const getSubRows = useCallback(
    (task: QueueTask) => (withSubTasks ? task.subtasks : undefined),
    [withSubTasks],
  )
  const { table } = useDataGrid<QueueTask>({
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
      <DataGrid {...dataGridPtBr} aria-label="Fila de tarefas" table={table} />
    </>
  )
}

interface Account {
  arr: number
  id: string
  name: string
  region: string
  renewal: string
}

const accounts: Account[] = [
  {
    arr: 120,
    id: 'a1',
    name: 'Atlas',
    region: 'Américas',
    renewal: '2027-01-10',
  },
  {
    arr: 80,
    id: 'a2',
    name: 'Borealis',
    region: 'Américas',
    renewal: '2026-12-02',
  },
  {
    arr: 45,
    id: 'a3',
    name: 'Cirrus',
    region: 'Américas',
    renewal: '2027-03-21',
  },
  {
    arr: 200,
    id: 'a4',
    name: 'Delta',
    region: 'Europa',
    renewal: '2027-02-14',
  },
  {
    arr: 60,
    id: 'a5',
    name: 'Eclipse',
    region: 'Europa',
    renewal: '2026-11-30',
  },
]

const regions = [...new Set(accounts.map((account) => account.region))]

const groupCellsColumns: DataGridColumnDef<Account>[] = [
  createSelectColumn<Account>(dataGridSelectColumnPtBr),
  {
    accessorKey: 'name',
    header: 'Conta',
    meta: { label: 'Conta' },
    size: 200,
  },
  {
    accessorKey: 'arr',
    header: 'ARR',
    meta: { align: 'end', label: 'ARR', variant: 'number' },
    size: 120,
  },
  {
    accessorKey: 'renewal',
    header: 'Renovação',
    meta: { label: 'Renovação' },
    size: 160,
  },
]

const sumArr = (rows: DataGridGroupCellContext<Account>['rows']) =>
  rows.reduce((total, row) => total + row.original.arr, 0)

const renderGroupCell = ({
  column,
  rows,
}: DataGridGroupCellContext<Account>) => {
  if (column.id === 'arr') {
    return <span>{sumArr(rows)}</span>
  }
  if (column.id === 'renewal') {
    const [next] = rows.map((row) => row.original.renewal).sort()
    return <span>{next}</span>
  }
  return null
}

export function AccountsGrid({
  collapsedGroupIds,
  onCollapsedGroupIdsChange,
}: Readonly<{
  collapsedGroupIds?: readonly string[]
  onCollapsedGroupIdsChange?: (groupIds: readonly string[]) => void
}>) {
  const { table } = useDataGrid<Account>({
    columns: groupCellsColumns,
    data: accounts,
    enableRowSelection: true,
    getRowId: (account) => account.id,
  })

  return (
    <DataGrid<Account>
      {...dataGridPtBr}
      aria-label="Contas por região"
      getRowGroup={(account) => account.region}
      table={table}
      {...(collapsedGroupIds ? { collapsedGroupIds } : {})}
      {...(onCollapsedGroupIdsChange ? { onCollapsedGroupIdsChange } : {})}
      renderGroupCell={renderGroupCell}
    />
  )
}

export function CollapseAllAccounts() {
  const [collapsed, setCollapsed] = useState<readonly string[]>([])
  const allCollapsed = collapsed.length === regions.length

  return (
    <div className="flex flex-col gap-2">
      <Button
        className="self-start"
        onClick={() => setCollapsed(allCollapsed ? [] : regions)}
        size="sm"
        variant="outline"
      >
        {allCollapsed ? 'Expandir todos' : 'Recolher todos'}
      </Button>
      <AccountsGrid
        collapsedGroupIds={collapsed}
        onCollapsedGroupIdsChange={setCollapsed}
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

const rowReorderColumns: DataGridColumnDef<RoutingRule>[] = [
  createRowDragColumn<RoutingRule>({
    getHandleLabel: (rule) => `Arrastar para reordenar a regra ${rule.name}`,
    headerLabel: 'Reordenar',
  }),
  {
    cell: ({ row }) => String(row.index + 1),
    header: 'Prioridade',
    id: 'rank',
    meta: { align: 'end', label: 'Prioridade' },
    size: 110,
  },
  {
    accessorKey: 'name',
    header: 'Regra',
    meta: { label: 'Regra' },
    size: 260,
  },
  {
    accessorKey: 'team',
    header: 'Equipe',
    meta: { label: 'Equipe' },
    size: 160,
  },
]

const announcements: DataGridRowDragAnnouncements = {
  end: ({ canceled, rowId, toIndex }) =>
    canceled
      ? `Movimento da linha ${rowId} cancelado`
      : `Linha ${rowId} solta na posição ${toIndex + 1}`,
  instructions:
    'Pressione espaço para pegar a linha, use as setas para mover e espaço para soltar.',
  over: ({ overIndex, rowId }) =>
    `Linha ${rowId} sobre a posição ${overIndex + 1}`,
  start: ({ index, rowCount, rowId }) =>
    `Linha ${rowId} pega na posição ${index + 1} de ${rowCount}`,
}

const arrayMove = <T,>(items: T[], from: number, to: number) => {
  const next = [...items]
  const [moved] = next.splice(from, 1)
  if (moved !== undefined) next.splice(to, 0, moved)
  return next
}

export function RulesGrid({
  onRowMove,
  virtualize = false,
}: Readonly<{
  onRowMove: (move: DataGridRowMove) => void
  virtualize?: boolean
}>) {
  const [rules, setRules] = useState(initialRules)
  const { table } = useDataGrid<RoutingRule>({
    columns: rowReorderColumns,
    data: rules,
    getRowId: (rule) => rule.id,
  })

  return (
    <DataGrid<RoutingRule>
      {...dataGridPtBr}
      aria-label="Regras de roteamento"
      rowDragAnnouncements={announcements}
      table={table}
      virtualize={virtualize}
      onRowMove={(move) => {
        onRowMove(move)
        setRules((current) => arrayMove(current, move.fromIndex, move.toIndex))
      }}
    />
  )
}
