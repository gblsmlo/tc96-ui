import type { Meta, StoryObj } from '@storybook/react-vite'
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
  DataGridSortSubmenu,
  DataTable,
  DataTableCell,
  type DataTableCellValueChange,
  type DataTableColumnDef,
  type DataTableColumnMeta,
  DataTableColumnsSubmenu,
  DataTableDescription,
  DataTableExpandToggle,
  type DataTableFeatures,
  type DataTableGroupCellContext,
  type DataTableRowDragAnnouncements,
  type DataTableRowMove,
  type DataTableTable,
  DataTableTitle,
  DataTableTitleCell,
  useDataTable,
  ViewSettings,
  ViewSettingsSection,
} from '@tc96/ui/patterns'
import { metaComponent } from '../../test-utils/meta-component'
import { DataTableCanvas } from './data-table-canvas.tsx'
import {
  type DataTableControls,
  dataTableControlArgs,
  dataTableControlArgTypes,
} from './data-table-controls.ts'
import { PlaygroundDataTable } from './data-table-playground.tsx'
import '@storybook/react-vite'
import type { SortingState } from '@tanstack/react-table'
import { Button } from '@tc96/ui/button'
import { useCallback, useEffect, useMemo, useState } from 'react'
import { expect, fn, screen, userEvent, waitFor, within } from 'storybook/test'
import { Slot } from '../../test-utils/anatomy-slot'
import { sleep } from '../../test-utils/sleep'
import { initialTasks, type Task } from '../collection/fixtures/tasks'
import {
  conditionLabels,
  operatorLabels,
} from '../data-grid/data-grid-table-blocks.tsx'
import {
  ComposedDataTable,
  TASK_PAGE_SIZE,
  TasksTable,
} from './data-table-layouts.tsx'

const meta = {
  args: {
    ...dataTableControlArgs,
    emptyMessage: 'Nenhuma tarefa para exibir.',
  },
  argTypes: {
    ...dataTableControlArgTypes,
    footer: {
      control: 'boolean',
      description:
        'Gives Tarefa and Estimativa `meta.aggregations`, which adds the footer with a count and a sum.',
    },
  },
  component: metaComponent(DataTable),
  decorators: [DataTableCanvas],
  parameters: {
    controls: {
      exclude: ['bordered', 'empty', 'loading', 'resizable', 'selectedRow'],
    },
  },
  render: (args) => <PlaygroundDataTable {...args} />,
  subcomponents: {
    DataTableCell,
    DataTableColumnsSubmenu,
    DataTableDescription,
    DataTableExpandToggle,
    DataTableTitle,
    DataTableTitleCell,
  },
  title: 'Patterns/DataTable',
} satisfies Meta<DataTableControls & DataTableBehaviorArgs>

export default meta

type Story = StoryObj<DataTableControls & DataTableBehaviorArgs>

export const Default: Story = {}

export const Borderless: Story = {
  args: { bordered: false },
  name: 'bordered false',
}

export const Loading: Story = {
  args: { loading: true },
}

export const Empty: Story = {
  args: { empty: true },
}

export const SelectedRow: Story = {
  args: { selectedRow: true },
}

export const WithColumnsMenu: Story = {
  render: () => <ComposedDataTable {...dataTableControlArgs} columnsMenu />,
}

export const WithoutFooter: Story = {
  render: () => <ComposedDataTable {...dataTableControlArgs} footer={false} />,
}

export const WithoutPagination: Story = {
  render: () => (
    <ComposedDataTable {...dataTableControlArgs} pagination={false} />
  ),
}

export const WithoutSelectionColumn: Story = {
  render: () => (
    <ComposedDataTable {...dataTableControlArgs} selection={false} />
  ),
}

export const WithoutRowClick: Story = {
  render: () => (
    <ComposedDataTable {...dataTableControlArgs} rowClick={false} />
  ),
}

export const ColumnResizing: Story = {
  render: () => <ComposedDataTable {...dataTableControlArgs} resizable />,
}

interface DataTableBehaviorArgs {
  onOpen: (task: Task) => void
}

const LOAD_DELAY = 2000

function LoadingTasksTable() {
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

const tableOf = (canvasElement: HTMLElement) =>
  within(canvasElement).getByRole('table', { name: 'Tarefas do lançamento' })

const bodyRowsOf = (table: HTMLElement) => [
  ...table.querySelectorAll<HTMLElement>('tbody tr'),
]

const pageOf = (page: number) =>
  initialTasks.slice((page - 1) * TASK_PAGE_SIZE, page * TASK_PAGE_SIZE)

const firstTwo = () => {
  const [first, second] = pageOf(1)
  if (!(first && second)) throw new Error('The fixture has fewer tasks.')
  return [first, second] as const
}

export const LoadingRowsAreAnnounced: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <TasksTable loading />,
  play: async ({ canvasElement }) => {
    const statuses = within(canvasElement).getAllByRole('status')
    const rows = canvasElement.querySelectorAll('tbody tr')

    await expect(statuses).toHaveLength(rows.length)
    for (const status of statuses) {
      await expect(status).toHaveTextContent('Carregando linha')
      await expect(status).toHaveAttribute('aria-busy', 'true')
    }
  },
}

export const LoadingKeepsTheRowHeight: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <LoadingTasksTable />,
  play: async ({ canvasElement }) => {
    const table = tableOf(canvasElement)
    const [first] = firstTwo()

    await expect(table).toHaveAttribute('aria-busy', 'true')
    await expect(bodyRowsOf(table)).toHaveLength(TASK_PAGE_SIZE)
    const skeletonRowHeight =
      bodyRowsOf(table)[0]?.getBoundingClientRect().height

    await within(canvasElement).findByRole(
      'checkbox',
      { name: `Selecionar ${first.title}` },
      { timeout: LOAD_DELAY * 2 },
    )
    await expect(table).not.toHaveAttribute('aria-busy')
    await expect(bodyRowsOf(table)[0]?.getBoundingClientRect().height).toBe(
      skeletonRowHeight,
    )
  },
}

interface FlagRow {
  id: string
  note: string
  title: string
}

const flagRows: FlagRow[] = [
  { id: 'a', note: 'Vence amanhã', title: 'Ação de cobrança' },
  { id: 'b', note: 'Sem prazo', title: 'Renovação de contrato' },
  { id: 'c', note: 'Atrasada', title: 'Audiência de conciliação' },
]

const flagColumns: DataTableColumnDef<FlagRow>[] = [
  {
    accessorFn: (row) => row.title,
    header: 'Título',
    id: 'title',
  },
  {
    cell: () => <span className="inline-flex size-6" data-testid="flag" />,
    header: () => <span className="sr-only">Leitura</span>,
    id: 'flag',
    meta: {
      fit: true,
      skeletonClassName: 'w-6',
    } satisfies DataTableColumnMeta<FlagRow>,
  },
  {
    accessorFn: (row) => row.note,
    header: 'Observação',
    id: 'note',
  },
]

function FitColumnTable() {
  const [loading, setIsLoading] = useState(true)
  const { table } = useDataTable<FlagRow>({
    columns: flagColumns,
    data: flagRows,
    getRowId: (row) => row.id,
  })

  useEffect(() => {
    let active = true
    sleep(LOAD_DELAY).then(() => {
      if (active) setIsLoading(false)
    })
    return () => {
      active = false
    }
  }, [])

  return (
    <DataTable
      aria-label="Itens com coluna ajustada"
      loading={loading}
      loadingCount={flagRows.length}
      table={table}
    />
  )
}

export const FitColumnKeepsItsWidthWhileLoading: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <FitColumnTable />,
  play: async ({ canvasElement }) => {
    const table = within(canvasElement).getByRole('table', {
      name: 'Itens com coluna ajustada',
    })
    const header = within(table).getByRole('columnheader', { name: 'Leitura' })
    const placeholder = table.querySelector('tbody tr td:nth-child(2) > *')
    await expect(table).toHaveAttribute('aria-busy', 'true')
    await expect(placeholder?.getBoundingClientRect().width).toBe(24)
    const loadingWidth = header.getBoundingClientRect().width

    await within(table).findAllByTestId('flag', {}, { timeout: LOAD_DELAY * 2 })
    await expect(table).not.toHaveAttribute('aria-busy')
    await expect(header.getBoundingClientRect().width).toBeCloseTo(
      loadingWidth,
      0,
    )
    await expect(header.className).toMatch(/(^|\s)w-px(\s|$)/)
    await expect(
      within(table).getByRole('columnheader', { name: 'Título' }).className,
    ).not.toMatch(/(^|\s)w-px(\s|$)/)
  },
}

export const RowOpensFromAPlainArea: Story = {
  tags: ['!dev', '!autodocs'],
  args: { onOpen: fn() },
  render: ({ onOpen }) => <TasksTable onOpen={onOpen} />,
  play: async ({ args, canvasElement }) => {
    const table = tableOf(canvasElement)
    const [first] = firstTwo()
    const plainCell = bodyRowsOf(table)[0]?.querySelectorAll('td')[1]
    if (!plainCell) throw new Error('The first row has no second cell.')

    const box = plainCell.getBoundingClientRect()
    const trigger = canvasElement.ownerDocument.elementFromPoint(
      box.left + box.width / 2,
      box.top + box.height / 2,
    )
    await expect(trigger).toHaveAccessibleName(`Abrir ${first.title}`)
    await userEvent.click(trigger as Element)
    await expect(args.onOpen).toHaveBeenCalledOnce()
    await expect(args.onOpen).toHaveBeenLastCalledWith(
      expect.objectContaining({ id: first.id }),
    )
  },
}

export const RowThatDoesNotOpen: Story = {
  tags: ['!dev', '!autodocs'],
  args: { onOpen: fn() },
  render: ({ onOpen }) => {
    const [, second] = firstTwo()
    return (
      <TasksTable canOpen={(task) => task.id !== second.id} onOpen={onOpen} />
    )
  },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement)
    const [first, second] = firstTwo()
    const closedRow = bodyRowsOf(tableOf(canvasElement))[1]
    if (!closedRow) throw new Error('The table has no second row.')

    await expect(
      canvas.getByRole('button', { name: `Abrir ${first.title}` }),
    ).toBeVisible()
    await expect(
      canvas.queryByRole('button', { name: `Abrir ${second.title}` }),
    ).toBeNull()
    await expect(closedRow).not.toHaveAttribute('data-interactive')
    await expect(
      closedRow.querySelector('[data-slot="data-table-row-trigger"]'),
    ).toBeNull()

    await userEvent.click(closedRow.querySelectorAll('td')[1] as Element)
    await expect(args.onOpen).not.toHaveBeenCalled()

    const checkbox = canvas.getByRole('checkbox', {
      name: `Selecionar ${second.title}`,
    })
    await userEvent.click(checkbox)
    await expect(checkbox).toHaveAttribute('aria-checked', 'true')
    await expect(closedRow).toHaveAttribute('data-state', 'selected')
  },
}

export const CellControlsKeepTheirClick: Story = {
  tags: ['!dev', '!autodocs'],
  args: { onOpen: fn() },
  render: ({ onOpen }) => <TasksTable onOpen={onOpen} />,
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement)
    const [, second] = firstTwo()

    const checkbox = canvas.getByRole('checkbox', {
      name: `Selecionar ${second.title}`,
    })
    await userEvent.click(checkbox)
    await expect(checkbox).toHaveAttribute('aria-checked', 'true')
    await expect(checkbox.closest('tr')).toHaveAttribute(
      'data-state',
      'selected',
    )

    await userEvent.click(
      canvas.getAllByRole('combobox', { name: /^Status/ })[0] as Element,
    )
    await userEvent.click(
      await screen.findByRole('option', { name: 'Em revisão' }),
    )
    await waitFor(() =>
      expect(
        canvas.getAllByRole('combobox', { name: /^Status/ })[0],
      ).toHaveAccessibleName(/Em revisão/),
    )
    await waitFor(() => expect(screen.queryByRole('listbox')).toBeNull())
    await expect(args.onOpen).not.toHaveBeenCalled()
  },
}

export const FooterAggregatesEveryPage: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <TasksTable />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)

    await expect(bodyRowsOf(tableOf(canvasElement))).toHaveLength(
      TASK_PAGE_SIZE,
    )
    await expect(
      canvas.getByRole('button', { name: /^Contagem / }),
    ).toHaveTextContent(String(initialTasks.length))

    await userEvent.click(canvas.getByRole('button', { name: /^Soma / }))
    await userEvent.click(
      await screen.findByRole('menuitemradio', { name: 'Contagem' }),
    )
    await waitFor(() =>
      expect(
        canvas.getAllByRole('button', { name: /^Contagem / }),
      ).toHaveLength(2),
    )
    for (const button of canvas.getAllByRole('button', {
      name: /^Contagem /,
    })) {
      await expect(button).toHaveTextContent(String(initialTasks.length))
    }

    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(screen.queryByRole('menu')).toBeNull())
  },
}

export const HidesAColumnFromTheMenu: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <TasksTable />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(
      canvas.getByRole('columnheader', { name: 'Prioridade' }),
    ).toBeInTheDocument()

    await userEvent.click(canvas.getByRole('button', { name: 'Exibição' }))
    await userEvent.click(
      await screen.findByRole('menuitem', { name: 'Colunas' }),
    )
    await userEvent.click(
      await screen.findByRole('menuitemcheckbox', {
        name: /Prioridade|priority/,
      }),
    )
    await expect(
      canvas.queryByRole('columnheader', { name: 'Prioridade' }),
    ).toBeNull()

    await userEvent.keyboard('{Escape}')
    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(screen.queryByRole('menu')).toBeNull())
  },
}

export const PagesKeepTheHeight: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <TasksTable />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const table = tableOf(canvasElement)
    const titles = () =>
      bodyRowsOf(table).map((row) =>
        row
          .querySelector('[data-slot="data-table-row-trigger"]')
          ?.getAttribute('aria-label')
          ?.replace('Abrir ', ''),
      )
    const tableHeight = table.getBoundingClientRect().height

    const goTo = async (name: string, page: number) => {
      await userEvent.click(canvas.getByRole('button', { name }))
      await waitFor(() =>
        expect(titles()).toEqual(pageOf(page).map((task) => task.title)),
      )
      await expect(table.getBoundingClientRect().height).toBe(tableHeight)
    }
    await goTo('Próxima página', 2)
    await goTo('Página anterior', 1)
  },
}

export const EmptyShowsTheMessageRow: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <ComposedDataTable {...dataTableControlArgs} empty />,
  play: async ({ canvasElement }) => {
    const table = within(canvasElement).getByRole('table', {
      name: 'Itens da coleção',
    })
    const headers = within(table).getAllByRole('columnheader')
    const bodyRows = bodyRowsOf(table)

    await expect(bodyRows).toHaveLength(1)
    const [cell, ...others] = bodyRows[0]?.querySelectorAll('td') ?? []
    await expect(others).toHaveLength(0)
    await expect(cell).toHaveTextContent(dataTableControlArgs.emptyMessage)
    await expect(cell).toHaveAttribute('colspan', String(headers.length))
    await expect(
      table.querySelector('[data-slot="data-table-row-trigger"]'),
    ).toBeNull()
    await expect(table.querySelector('[data-slot="table-footer"]')).toBeNull()
  },
}

export const UnusedOptionsKeepTheMarkup: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <ComposedDataTable {...dataTableControlArgs} />,
  play: async ({ canvasElement }) => {
    const table = within(canvasElement).getByRole('table', {
      name: 'Itens da coleção',
    })

    await expect(table).not.toHaveAttribute('data-density')
    await expect(table).not.toHaveAttribute('aria-busy')
    await expect(table.querySelectorAll('tbody')).toHaveLength(1)
    await expect(
      table.querySelector(
        '[data-slot="data-table-group-row"], [data-loading-more], [data-slot="data-table-input-cell"], [data-slot="data-table-row-drag-handle"]',
      ),
    ).toBeNull()
    for (const row of table.querySelectorAll('tbody tr')) {
      await expect(row.className).not.toContain('data-dnd-dragging')
    }
    await expect(
      canvasElement.querySelector('[data-slot="data-table-selection-actions"]'),
    ).toBeNull()
  },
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

function InvoicesTable() {
  const { table } = useDataTable<Invoice>({
    columns: invoiceColumns,
    data: invoices,
    getRowId: (invoice) => invoice.id,
  })

  return <DataTable aria-label="Faturas" table={table} />
}

const contentEndOf = (cell: HTMLElement) => {
  const range = document.createRange()
  range.selectNodeContents(cell)
  return range.getBoundingClientRect().right
}

const innerEndOf = (cell: HTMLElement) =>
  cell.getBoundingClientRect().right -
  Number.parseFloat(getComputedStyle(cell).paddingInlineEnd)

export const EndColumnAlignsHeaderAndBody: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <InvoicesTable />,
  play: async ({ canvasElement }) => {
    const table = within(canvasElement).getByRole('table', { name: 'Faturas' })
    const header = within(table).getByRole('columnheader', { name: 'Valor' })
    const [amount] = within(table).getAllByTestId('amount')
    const cell = amount?.closest('td')
    if (!(amount && cell)) throw new Error('The amount cell is missing.')

    await expect(getComputedStyle(header).textAlign).toBe('end')
    await expect(getComputedStyle(cell).textAlign).toBe('end')
    await expect(contentEndOf(header)).toBeCloseTo(innerEndOf(header), 0)
    await expect(amount.getBoundingClientRect().right).toBeCloseTo(
      innerEndOf(cell),
      0,
    )
    await expect(
      within(table).getByRole('columnheader', { name: 'Cliente' }).className,
    ).not.toMatch(/text-(start|center|end)/)
    for (const startCell of table.querySelectorAll('tbody td:first-child')) {
      await expect(startCell.className).not.toMatch(/text-(start|center|end)/)
    }
  },
}

interface Transaction {
  amount: number
  id: string
  memo: string
}

const PAGE = 25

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

const onEndReached = fn()

function LedgerTable({
  initialCount = PAGE,
  loadMore = false,
  loadingMore = false,
}: Readonly<{
  initialCount?: number
  loadMore?: boolean
  loadingMore?: boolean
}>) {
  const [data, setData] = useState(() => transactionsFrom(0, initialCount))
  const [loading, setLoading] = useState(false)
  const { table } = useDataTable<Transaction>({
    columns,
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
        ...transactionsFrom(current.length, PAGE),
      ])
      setLoading(false)
    })
  }

  return (
    <div className="flex h-80 flex-col">
      <DataTable<Transaction>
        aria-label="Extrato"
        loadingMore={loadingMore || loading}
        onEndReached={handleEndReached}
        table={table}
      />
    </div>
  )
}

const endReachedTableOf = (canvasElement: HTMLElement) =>
  within(canvasElement).getByRole('table', { name: 'Extrato' })

const viewportOf = (canvasElement: HTMLElement) => {
  const viewport = canvasElement.querySelector<HTMLElement>(
    '[data-slot="data-table-viewport"]',
  )
  if (!viewport) throw new Error('The table viewport is missing.')
  return viewport
}

const scrollTo = async (viewport: HTMLElement, top: number) => {
  viewport.scrollTop = top
  await sleep(120)
}

const scrollToEnd = (viewport: HTMLElement) =>
  scrollTo(viewport, viewport.scrollHeight - viewport.clientHeight)

const loadingMoreRows = (table: HTMLElement) =>
  table.querySelectorAll('[data-loading-more="true"]')

export const EndReachedStaysQuietAwayFromTheEnd: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <LedgerTable />,
  play: async ({ canvasElement }) => {
    onEndReached.mockClear()
    const viewport = viewportOf(canvasElement)
    await waitFor(() =>
      expect(viewport.scrollHeight).toBeGreaterThan(viewport.clientHeight),
    )
    await scrollTo(viewport, 40)
    await expect(onEndReached).not.toHaveBeenCalled()
  },
}

export const EndReachedFiresOncePerDataLength: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <LedgerTable loadMore />,
  play: async ({ canvasElement }) => {
    onEndReached.mockClear()
    const viewport = viewportOf(canvasElement)
    await waitFor(() =>
      expect(viewport.scrollHeight).toBeGreaterThan(viewport.clientHeight),
    )
    await scrollToEnd(viewport)
    await waitFor(() => expect(onEndReached).toHaveBeenCalledTimes(1))
    await waitFor(() =>
      expect(
        endReachedTableOf(canvasElement).querySelectorAll(
          'tbody tr[data-slot="table-row"]:not([data-loading-more])',
        ),
      ).toHaveLength(PAGE * 2),
    )

    await scrollToEnd(viewport)
    await waitFor(() => expect(onEndReached).toHaveBeenCalledTimes(2))
  },
}

export const EndReachedFiresWhenTheRowsDoNotFillTheViewport: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => {
    onEndReached.mockClear()
    return <LedgerTable initialCount={3} />
  },
  play: async () => {
    await waitFor(() => expect(onEndReached).toHaveBeenCalledTimes(1))
  },
}

export const LoadingMoreAppendsSkeletonRows: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <LedgerTable loadingMore />,
  play: async ({ canvasElement }) => {
    onEndReached.mockClear()
    const table = endReachedTableOf(canvasElement)
    await expect(loadingMoreRows(table)).toHaveLength(3)
    await expect(table).toHaveAttribute('aria-busy', 'true')
    const rows = [...table.querySelectorAll('tbody tr')]
    await expect(rows.indexOf(loadingMoreRows(table)[0] as Element)).toBe(PAGE)

    await scrollToEnd(viewportOf(canvasElement))
    await sleep(200)
    await expect(onEndReached).not.toHaveBeenCalled()
  },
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

const onExpandedChange = fn()

const subtasksOf = (task: QueueTask) => task.subtasks

function QueueTable({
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

  return <DataTable aria-label="Fila de tarefas" table={table} />
}

function ControlledQueueTable({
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

const expandingTableOf = (canvasElement: HTMLElement) =>
  within(canvasElement).getByRole('table', { name: 'Fila de tarefas' })

const titles = (table: HTMLElement) =>
  [...table.querySelectorAll('tbody tr')].map(
    (row) => row.querySelector('td')?.textContent,
  )

export const ExpandingKeepsTheTableRole: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <QueueTable />,
  play: async ({ canvasElement }) => {
    const table = expandingTableOf(canvasElement)
    await expect(table.tagName).toBe('TABLE')
    for (const row of table.querySelectorAll('tbody tr')) {
      await expect(row).not.toHaveAttribute('aria-level')
      await expect(row).not.toHaveAttribute('aria-expanded')
    }
  },
}

function SwappableSubRowsTable() {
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
      <DataTable aria-label="Fila de tarefas" table={table} />
    </>
  )
}

export const ANewGetSubRowsRebuildsTheTree: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <SwappableSubRowsTable />,
  play: async ({ canvasElement }) => {
    const table = expandingTableOf(canvasElement)
    await expect(
      within(table).getAllByRole('button', { name: /^Expandir subtarefas/ }),
    ).toHaveLength(2)
    await userEvent.click(
      within(canvasElement).getByRole('button', { name: 'Remover subtarefas' }),
    )
    await waitFor(() =>
      expect(
        within(table).queryAllByRole('button', { name: /subtarefas/ }),
      ).toHaveLength(0),
    )
  },
}

export const ToggleShowsTheSubRowsIndented: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <QueueTable />,
  play: async ({ canvasElement }) => {
    const table = expandingTableOf(canvasElement)
    const canvas = within(table)
    await expect(titles(table)).toHaveLength(4)

    const toggle = canvas.getByRole('button', {
      name: 'Expandir subtarefas de Fechar o contrato de Atlas',
    })
    await expect(toggle).toHaveAttribute('aria-expanded', 'false')
    await userEvent.click(toggle)

    await waitFor(() =>
      expect(titles(table)).toEqual([
        'Fechar o contrato de Atlas',
        'Revisar o contrato',
        'Coletar as assinaturas',
        'Atualizar o painel de renovações',
        'Planejar o trimestre',
        'Enviar o resumo semanal',
      ]),
    )
    await expect(
      canvas.getByRole('button', {
        name: 'Recolher subtarefas de Fechar o contrato de Atlas',
      }),
    ).toHaveAttribute('aria-expanded', 'true')
    const child = canvas
      .getByText('Revisar o contrato')
      .closest<HTMLElement>('[data-slot="data-table-expand"]')
    await expect(child).toHaveAttribute('data-depth', '1')
    await expect(child?.style.paddingInlineStart).toBe('20px')
  },
}

export const ExpandedIsControlled: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <ControlledQueueTable onExpandedChange={onExpandedChange} />,
  play: async ({ canvasElement }) => {
    onExpandedChange.mockClear()
    const table = expandingTableOf(canvasElement)
    await expect(within(table).getByText('Mapear os riscos')).toBeVisible()

    await userEvent.click(
      within(table).getByRole('button', {
        name: 'Recolher subtarefas de Planejar o trimestre',
      }),
    )
    await expect(onExpandedChange).toHaveBeenCalledWith({})
    await waitFor(() =>
      expect(within(table).queryByText('Mapear os riscos')).toBeNull(),
    )
  },
}

export const PagesCountTopLevelRows: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <QueueTable expanded={{ 'T-1': true }} pageSize={2} />,
  play: async ({ canvasElement }) => {
    const table = expandingTableOf(canvasElement)
    await expect(titles(table)).toEqual([
      'Fechar o contrato de Atlas',
      'Revisar o contrato',
      'Coletar as assinaturas',
      'Atualizar o painel de renovações',
    ])
  },
}

interface Account {
  arr: number
  id: string
  name: string
  region: string
}

const accounts: Account[] = [
  { arr: 120, id: 'a1', name: 'Acme', region: 'América' },
  { arr: 80, id: 'a2', name: 'Globex', region: 'América' },
  { arr: 60, id: 'a3', name: 'Initech', region: 'Europa' },
  { arr: 40, id: 'a4', name: 'Umbrella', region: 'Europa' },
  { arr: 30, id: 'a5', name: 'Hooli', region: 'Ásia' },
]

const groupsColumns: DataTableColumnDef<Account>[] = [
  { accessorKey: 'name', header: 'Conta', meta: { label: 'Conta' } },
  {
    accessorKey: 'arr',
    header: 'ARR',
    meta: { align: 'end', label: 'ARR' },
  },
]

const regionOf = (account: Account) => account.region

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

const onCollapsedChange = fn()

function AccountsTable({
  subtotals = false,
}: Readonly<{ subtotals?: boolean }>) {
  const { table } = useDataTable<Account>({
    columns: groupsColumns,
    data: accounts,
    getRowId: (account) => account.id,
  })

  return (
    <DataTable
      aria-label="Contas por região"
      getGroupToggleLabel={groupToggleLabel}
      getRowGroup={regionOf}
      table={table}
      {...(subtotals ? { renderGroupCell: renderSubtotal } : {})}
    />
  )
}

const regions = ['América', 'Europa', 'Ásia']

function CollapseAllAccounts() {
  const [collapsed, setCollapsed] = useState<readonly string[]>([])
  const { table } = useDataTable<Account>({
    columns: groupsColumns,
    data: accounts,
    getRowId: (account) => account.id,
  })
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
      <DataTable
        aria-label="Contas por região"
        collapsedGroupIds={collapsed}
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

const groupsTableOf = (canvasElement: HTMLElement) =>
  within(canvasElement).getByRole('table', { name: 'Contas por região' })

const groupRowsOf = (table: HTMLElement) => [
  ...table.querySelectorAll<HTMLElement>('[data-slot="data-table-group-row"]'),
]

const accountNames = (table: HTMLElement) =>
  [...table.querySelectorAll('tbody tr[data-slot="table-row"]')].map(
    (row) => row.querySelector('td')?.textContent,
  )

export const EachRunOpensAGroupBody: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <AccountsTable />,
  play: async ({ canvasElement }) => {
    const table = groupsTableOf(canvasElement)
    const bodies = table.querySelectorAll('tbody')
    await expect(bodies).toHaveLength(3)
    const headers = within(table).getAllByRole('rowheader')
    await expect(headers.map((header) => header.textContent)).toEqual([
      'América2',
      'Europa2',
      'Ásia1',
    ])
    for (const header of headers) {
      await expect(header).toHaveAttribute('scope', 'rowgroup')
      await expect(header).toHaveAttribute('colspan', '2')
    }
    await expect(
      within(bodies[1] as HTMLElement).getByText('Initech'),
    ).toBeVisible()
  },
}

export const ChevronCollapsesItsGroup: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <AccountsTable />,
  play: async ({ canvasElement }) => {
    const table = groupsTableOf(canvasElement)
    const toggle = within(table).getByRole('button', { name: 'Ocultar Europa' })
    await expect(toggle).toHaveAttribute('aria-expanded', 'true')
    await userEvent.click(toggle)

    await waitFor(() =>
      expect(accountNames(table)).toEqual(['Acme', 'Globex', 'Hooli']),
    )
    const collapsed = within(table).getByRole('button', {
      name: 'Mostrar Europa',
    })
    await expect(collapsed).toHaveAttribute('aria-expanded', 'false')
    await expect(groupRowsOf(table)[1]).toHaveAttribute(
      'data-collapsed',
      'true',
    )
  },
}

export const GroupCellsShowPerColumnSubtotals: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <AccountsTable subtotals />,
  play: async ({ canvasElement }) => {
    const table = groupsTableOf(canvasElement)
    const [america] = groupRowsOf(table)
    if (!america) throw new Error('The first group row is missing.')
    await expect(america.children).toHaveLength(2)
    await expect(america.children[0]?.tagName).toBe('TH')
    await expect(america.children[0]).not.toHaveAttribute('colspan')
    await expect(
      within(table)
        .getAllByTestId('subtotal')
        .map((cell) => cell.textContent),
    ).toEqual(['200', '100', '30'])
    await expect(
      america.querySelector('[data-slot="data-table-group-cell"]'),
    ).toHaveClass('text-end')
  },
}

export const CollapseAllUsesTheControlledList: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <CollapseAllAccounts />,
  play: async ({ canvasElement }) => {
    onCollapsedChange.mockClear()
    const canvas = within(canvasElement)
    const table = groupsTableOf(canvasElement)
    await userEvent.click(
      canvas.getByRole('button', { name: 'Recolher todos' }),
    )
    await waitFor(() => expect(accountNames(table)).toEqual([]))
    await expect(groupRowsOf(table)).toHaveLength(3)

    await userEvent.click(
      within(table).getByRole('button', { name: 'Expandir Ásia' }),
    )
    await expect(onCollapsedChange).toHaveBeenLastCalledWith([
      'América',
      'Europa',
    ])
    await waitFor(() => expect(accountNames(table)).toEqual(['Hooli']))
  },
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

function RulesTable({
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

const onRowMove = fn()

const rowReorderTableOf = (canvasElement: HTMLElement) =>
  within(canvasElement).getByRole('table', { name: 'Regras de roteamento' })

const handles = (canvasElement: HTMLElement) =>
  within(rowReorderTableOf(canvasElement)).getAllByRole('button', {
    name: /^Arrastar para reordenar/,
  })

const focusFirstHandle = async (canvasElement: HTMLElement) => {
  const [first] = handles(canvasElement)
  if (!first) throw new Error('The table has no handle.')
  await waitFor(() => expect(first).toHaveAttribute('aria-pressed', 'false'))
  first.focus()
}

const ruleNames = (canvasElement: HTMLElement) =>
  [
    ...rowReorderTableOf(canvasElement).querySelectorAll<HTMLElement>(
      'tbody tr[data-slot="table-row"]',
    ),
  ].map((row) => row.querySelectorAll('td')[1]?.textContent)

const liveRegionText = () =>
  [...document.querySelectorAll('[id^="dnd-kit-announcement"]')].at(-1)
    ?.textContent ?? ''

export const KeyboardMovesATableRow: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <RulesTable onMove={onRowMove} />,
  play: async ({ canvasElement }) => {
    onRowMove.mockClear()
    await expect(
      within(rowReorderTableOf(canvasElement)).getByRole('columnheader', {
        name: 'Reordenar',
      }),
    ).toBeInTheDocument()
    await focusFirstHandle(canvasElement)
    await userEvent.keyboard(' ')
    await waitFor(() =>
      expect(liveRegionText()).toBe('Linha r1 pega na posição 1 de 4'),
    )
    await userEvent.keyboard('{ArrowDown}')
    await userEvent.keyboard(' ')

    await waitFor(() => expect(onRowMove).toHaveBeenCalledTimes(1))
    await expect(onRowMove).toHaveBeenCalledWith({
      fromIndex: 0,
      overRowId: 'r2',
      rowId: 'r1',
      toIndex: 1,
    })
    await waitFor(() =>
      expect(ruleNames(canvasElement)).toEqual([
        'Pedidos de reembolso',
        'Clientes enterprise',
        'Falhas de integração',
        'Demais solicitações',
      ]),
    )
    await expect(liveRegionText()).toBe('Linha r1 solta na posição 2')
  },
}

export const EscapeCancelsTheTableMove: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <RulesTable onMove={onRowMove} />,
  play: async ({ canvasElement }) => {
    onRowMove.mockClear()
    await focusFirstHandle(canvasElement)
    await userEvent.keyboard(' ')
    await userEvent.keyboard('{ArrowDown}')
    await userEvent.keyboard('{Escape}')

    await waitFor(() => expect(liveRegionText()).toContain('cancelado'))
    await expect(onRowMove).not.toHaveBeenCalled()
    await expect(ruleNames(canvasElement)[0]).toBe('Clientes enterprise')
  },
}

export const SortedTableDisablesTheHandles: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <RulesTable sorted />,
  play: async ({ canvasElement }) => {
    for (const handle of handles(canvasElement)) {
      await expect(handle).toBeDisabled()
    }
  },
}

export const GroupedTableDisablesTheHandles: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <RulesTable grouped />,
  play: async ({ canvasElement }) => {
    for (const handle of handles(canvasElement)) {
      await expect(handle).toBeDisabled()
    }
  },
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

const onSortingChange = fn()

const onDensityChange = fn()

const onColumnVisibilityChange = fn()

function MembersToolbar({
  table,
}: Readonly<{ table: DataTableTable<Member> }>) {
  return (
    <CollectionToolbar
      right={
        <ViewSettings onClearFilters={() => undefined}>
          <ViewSettingsSection label="Organizado por">
            <DataGridSortSubmenu table={table} />
            <DataGridDensitySubmenu table={table} />
            <DataTableColumnsSubmenu table={table} />
          </ViewSettingsSection>
        </ViewSettings>
      }
    />
  )
}

function MembersTable() {
  const [sorting, setSorting] = useState<SortingState>([])
  const [density, setDensity] = useState<CollectionDensity>('short')
  const { table } = useDataTable<Member>({
    columns: memberColumns,
    data: members,
    density,
    enableRowSelection: true,
    enableSorting: true,
    getRowId: (member) => member.id,
    onColumnVisibilityChange,
    onDensityChange: (next) => {
      onDensityChange(next)
      setDensity(next)
    },
    onSortingChange: (next) => {
      onSortingChange(next)
      setSorting(next)
    },
    sorting,
  })

  return (
    <div className="flex flex-col gap-2">
      <MembersToolbar table={table} />
      <DataTable<Member>
        aria-label="Membros"
        selectionActions={({ clearSelection, selectedCount, selectedRows }) => (
          <ActionBar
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

const tableBlocksTableOf = (canvasElement: HTMLElement, name = 'Membros') =>
  within(canvasElement).getByRole('table', { name })

const firstCellTexts = (table: HTMLElement, column = 1) =>
  [...table.querySelectorAll('tbody tr')].map(
    (row) => row.querySelectorAll('td')[column]?.textContent,
  )

const openViewSettings = async (canvasElement: HTMLElement, item: string) => {
  await userEvent.click(
    within(canvasElement).getByRole('button', { name: 'Exibição' }),
  )
  await userEvent.click(await screen.findByRole('menuitem', { name: item }))
}

const closeMenus = async () => {
  await userEvent.keyboard('{Escape}')
  await userEvent.keyboard('{Escape}')
  await waitFor(() => expect(screen.queryByRole('menu')).toBeNull())
}

export const SelectColumnOpensTheSelectionActions: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <MembersTable />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const actionsSlot = () =>
      canvasElement.querySelector('[data-slot="data-table-selection-actions"]')
    await expect(actionsSlot()).toBeNull()

    await userEvent.click(
      canvas.getByRole('checkbox', { name: 'Selecionar Bruno Melo' }),
    )
    await waitFor(() => expect(actionsSlot()).not.toBeNull())
    await expect(
      within(actionsSlot() as HTMLElement).getByText('1 selecionado'),
    ).toBeVisible()

    await userEvent.click(
      canvas.getByRole('checkbox', { name: 'Selecionar todos os membros' }),
    )
    await expect(
      within(actionsSlot() as HTMLElement).getByText('4 selecionados'),
    ).toBeVisible()

    await userEvent.click(
      canvas.getByRole('button', { name: 'Limpar seleção' }),
    )
    await waitFor(() => expect(actionsSlot()).toBeNull())
  },
}

export const SortSubmenuDrivesAControlledTable: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <MembersTable />,
  play: async ({ canvasElement }) => {
    onSortingChange.mockClear()
    await openViewSettings(canvasElement, 'Ordenação')
    await userEvent.click(
      await screen.findByRole('menuitem', { name: 'Nome: decrescente' }),
    )
    await expect(onSortingChange).toHaveBeenLastCalledWith([
      { desc: true, id: 'name' },
    ])
    await waitFor(() =>
      expect(firstCellTexts(tableBlocksTableOf(canvasElement))[0]).toBe(
        'Diego Rocha',
      ),
    )
    await closeMenus()
  },
}

export const DensitySubmenuChangesTheRowHeight: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <MembersTable />,
  play: async ({ canvasElement }) => {
    onDensityChange.mockClear()
    const table = tableBlocksTableOf(canvasElement)
    const row = () => table.querySelector('tbody tr') as HTMLElement
    await expect(table).toHaveAttribute('data-density', 'short')
    const shortHeight = row().getBoundingClientRect().height

    await openViewSettings(canvasElement, 'Altura das linhas')
    await userEvent.click(
      await screen.findByRole('menuitemradio', { name: 'Alta' }),
    )
    await expect(onDensityChange).toHaveBeenLastCalledWith('tall')
    await waitFor(() => expect(table).toHaveAttribute('data-density', 'tall'))
    await expect(row().getBoundingClientRect().height).toBe(shortHeight + 20)
    await closeMenus()
  },
}

export const ColumnVisibilityReportsTheResolvedValue: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <MembersTable />,
  play: async ({ canvasElement }) => {
    onColumnVisibilityChange.mockClear()
    await openViewSettings(canvasElement, 'Colunas')
    await userEvent.click(
      await screen.findByRole('menuitemcheckbox', { name: 'Papel' }),
    )
    await expect(onColumnVisibilityChange).toHaveBeenLastCalledWith({
      role: false,
    })
    await expect(
      within(tableBlocksTableOf(canvasElement)).queryByRole('columnheader', {
        name: 'Papel',
      }),
    ).toBeNull()
    await closeMenus()
  },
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

function FilteredMembersTable() {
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
      <DataTable<Member> aria-label="Membros" table={table} />
    </div>
  )
}

export const ConditionFiltersFilterATable: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <FilteredMembersTable />,
  play: async ({ canvasElement }) => {
    const table = tableBlocksTableOf(canvasElement)
    await expect(firstCellTexts(table)).toEqual(['Ana Lima', 'Carla Dias'])

    await userEvent.click(
      within(canvasElement).getByRole('button', { name: 'Limpar filtros' }),
    )
    await waitFor(() => expect(firstCellTexts(table)).toHaveLength(4))
  },
}

interface Product {
  id: string
  name: string
  price: number
}

const PRICE_MESSAGE = 'O preço não pode ser negativo.'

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

const onCellValueChange = fn()

function InventoryTable() {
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

  return <DataTable<Product> aria-label="Estoque" table={table} />
}

export const EditableCellValidatesAndCommits: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <InventoryTable />,
  play: async ({ canvasElement }) => {
    onCellValueChange.mockClear()
    const table = within(tableBlocksTableOf(canvasElement, 'Estoque'))
    await userEvent.click(table.getByRole('button', { name: 'Preço: R$ 10' }))
    const input = table.getByRole('textbox', { name: 'Preço' })
    await userEvent.clear(input)
    await userEvent.type(input, '-1')
    await expect(input).toHaveAttribute('aria-invalid', 'true')
    await expect(input).toHaveAccessibleDescription(PRICE_MESSAGE)
    await expect(input.closest('td')).toHaveAttribute('data-invalid')
    await userEvent.keyboard('{Enter}')
    await expect(onCellValueChange).not.toHaveBeenCalled()

    await userEvent.clear(input)
    await userEvent.type(input, '25{Enter}')
    await expect(onCellValueChange).toHaveBeenCalledWith({
      columnId: 'price',
      rowId: 'p1',
      value: '25',
    })
    await expect(
      await table.findByRole('button', { name: 'Preço: R$ 25' }),
    ).toHaveFocus()
  },
}

export const EscapeRestoresTheStoredValue: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <InventoryTable />,
  play: async ({ canvasElement }) => {
    onCellValueChange.mockClear()
    const table = within(tableBlocksTableOf(canvasElement, 'Estoque'))
    await userEvent.click(
      table.getByRole('button', { name: 'Editar Produto, Caneta' }),
    )
    const input = table.getByRole('textbox', { name: 'Produto' })
    await userEvent.type(input, ' azul')
    await userEvent.keyboard('{Escape}')
    await expect(onCellValueChange).not.toHaveBeenCalled()
    await expect(
      table.getByRole('button', { name: 'Editar Produto, Caneta' }),
    ).toBeVisible()
  },
}

export const ReleaseTasks: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <TasksTable />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const table = canvas.getByRole('table', { name: 'Tarefas do lançamento' })
    await expect(within(table).getAllByRole('row')).toHaveLength(
      TASK_PAGE_SIZE + 2,
    )
    await expect(
      canvas.getByRole('button', { name: /^Contagem / }),
    ).toHaveTextContent(String(initialTasks.length))
    await expect(
      canvas.getByRole('button', { name: 'Exibição' }),
    ).toBeInTheDocument()
  },
}

interface AnatomyRecord {
  first: string
  id: string
  second: string
  third: string
}

const records: AnatomyRecord[] = ['a', 'b', 'c'].map((id) => ({
  first: id,
  id,
  second: id,
  third: id,
}))

const valueColumns: DataTableColumnDef<AnatomyRecord>[] = (
  ['first', 'second', 'third'] as const
).map((accessorKey) => ({
  accessorKey,
  cell: () => <Slot name="cell" />,
  footer: () => <Slot name="footer" />,
  header: () => <Slot name="header" />,
}))

const anatomyColumns: DataTableColumnDef<AnatomyRecord>[] = [
  {
    accessorKey: 'id',
    cell: () => (
      <div className="flex flex-col gap-1 rounded-sm border border-dashed p-1.5">
        <span className="text-muted-foreground text-xs">cell</span>
        <DataTableTitleCell>
          <DataTableTitle>
            <Slot name="title" />
          </DataTableTitle>
          <DataTableDescription>
            <Slot name="description" />
          </DataTableDescription>
        </DataTableTitleCell>
      </div>
    ),
    footer: () => <Slot name="footer" />,
    header: () => <Slot name="header" />,
  },
  ...valueColumns,
]

function AnatomyTable() {
  const { table } = useDataTable<AnatomyRecord>({
    columns: anatomyColumns,
    data: records,
    getRowId: (record) => record.id,
  })

  return <DataTable aria-label="Anatomy" table={table} />
}

export const Anatomy: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <AnatomyTable />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getAllByRole('columnheader')).toHaveLength(4)
    for (const slot of [
      'data-table',
      'data-table-viewport',
      'table-header',
      'table-body',
      'data-table-title-cell',
      'data-table-title',
      'data-table-description',
      'table-footer',
    ]) {
      await expect(
        canvasElement.querySelector(`[data-slot="${slot}"]`),
      ).not.toBeNull()
    }
  },
}
