import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  createRowDragColumn,
  createSelectColumn,
  DataGrid,
  DataGridCell,
  type DataGridColumnDef,
  DataGridColumnsSubmenu,
  DataGridConditionFilters,
  DataGridDensitySubmenu,
  DataGridExpandToggle,
  DataGridFilterMenu,
  type DataGridGroupCellContext,
  DataGridPagination,
  type DataGridRowDragAnnouncements,
  type DataGridRowMove,
  DataGridSearch,
  DataGridSelectionSummary,
  DataGridSortSubmenu,
  type PaginatedTable,
  useDataGrid,
} from '@tc96/patterns'
import { metaComponent } from '../../test-utils/meta-component'
import { DataGridCanvas } from './data-grid-canvas.tsx'
import {
  type DataGridControls,
  dataGridControlArgs,
  dataGridControlArgTypes,
} from './data-grid-controls.ts'
import { gridItems } from './data-grid-data.ts'
import {
  ComposedDataGrid,
  TASK_PAGE_SIZE,
  TasksGrid,
} from './data-grid-layouts.tsx'
import '@storybook/react-vite'
import { Button } from '@tc96/primitives/button'
import { useCallback, useEffect, useState } from 'react'
import { expect, fn, screen, userEvent, waitFor, within } from 'storybook/test'
import { Slot } from '../../test-utils/anatomy-slot'
import {
  centerXOf,
  gapBetween,
  heightOf,
  startOf,
  textStartOf,
} from '../../test-utils/edges'
import { sleep } from '../../test-utils/sleep'
import { initialTasks } from '../collection/fixtures/tasks'
import {
  InventoryGrid,
  PageSizeGrid,
  PRICE_NEGATIVE_MESSAGE,
  RenewalsGrid,
} from './data-grid-table-blocks.tsx'
import {
  dataGridPaginationPtBr,
  dataGridPtBr,
  dataGridSelectColumnPtBr,
} from '../../vocabulary/pt-br/patterns/data-grid.ts'

const meta = {
  args: dataGridControlArgs,
  argTypes: dataGridControlArgTypes,
  component: metaComponent(DataGrid),
  decorators: [DataGridCanvas],
  parameters: {
    controls: {
      exclude: ['empty', 'fillColumn', 'loading', 'selectedRow'],
    },
  },
  render: (args) => <ComposedDataGrid {...args} />,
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
  title: 'Patterns/DataGrid',
} satisfies Meta<DataGridControls>

export default meta

type Story = StoryObj<DataGridControls>

export const Default: Story = {}

export const Loading: Story = {
  args: { loading: true },
}

export const Empty: Story = {
  args: { empty: true },
}

export const SelectedRow: Story = {
  args: { selectedRow: true },
}

export const GroupedByOwner: Story = {
  render: () => <ComposedDataGrid {...dataGridControlArgs} grouped />,
}

export const WithAddRow: Story = {
  render: () => <ComposedDataGrid {...dataGridControlArgs} addRow />,
}

export const WithoutPagination: Story = {
  render: () => (
    <ComposedDataGrid {...dataGridControlArgs} pagination={false} />
  ),
}

export const WithoutSelectionColumn: Story = {
  render: () => <ComposedDataGrid {...dataGridControlArgs} selection={false} />,
}

export const WithoutFillColumn: Story = {
  render: () => (
    <ComposedDataGrid {...dataGridControlArgs} fillColumn={false} />
  ),
}

export const WithConditionFilters: Story = {
  render: () => (
    <RenewalsGrid
      initialConditions={[
        {
          columnId: 'segment',
          id: 'c1',
          operator: 'is',
          value: ['enterprise'],
        },
        {
          columnId: 'risk',
          id: 'c2',
          operator: 'is-any-of',
          value: ['high', 'medium'],
        },
      ]}
    />
  ),
}

export const WithPageSizeSelector: Story = {
  render: () => <PageSizeGrid />,
}

export const WithCellValidation: Story = {
  render: () => (
    <InventoryGrid serverErrors={{ 'INV-2:sku': 'O SKU já está em uso.' }} />
  ),
}

const LOAD_DELAY = 2000

function LoadingTasksGrid() {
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

  return <TasksGrid loading={loading} />
}

const gridOf = (canvasElement: HTMLElement) =>
  within(canvasElement).getByRole('grid', { name: 'Tarefas do lançamento' })

const bodyRowsOf = (grid: HTMLElement) =>
  [...grid.querySelectorAll<HTMLElement>('[role="row"]')].filter((row) =>
    row.querySelector('[role="gridcell"]'),
  )

const firstTask = () => {
  const [first] = initialTasks
  if (!first) throw new Error('The fixture has no task.')
  return first
}

const pageOf = (page: number) =>
  initialTasks.slice((page - 1) * TASK_PAGE_SIZE, page * TASK_PAGE_SIZE)

export const LoadingRowsAreAnnounced: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <TasksGrid loading />,
  play: async ({ canvasElement }) => {
    const statuses = within(canvasElement).getAllByRole('status')
    const rows = canvasElement.querySelectorAll('[role=row][data-cell]')

    await expect(statuses).toHaveLength(rows.length)
    for (const status of statuses) {
      await expect(status).toHaveTextContent('Carregando linha')
      await expect(status).toHaveAttribute('aria-busy', 'true')
    }
  },
}

export const LoadingKeepsTheRowHeight: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <LoadingTasksGrid />,
  play: async ({ canvasElement }) => {
    const grid = gridOf(canvasElement)
    await expect(grid).toHaveAttribute('aria-busy', 'true')
    const skeletonRowHeight =
      bodyRowsOf(grid)[0]?.getBoundingClientRect().height

    await within(canvasElement).findByText(firstTask().title, undefined, {
      timeout: LOAD_DELAY * 2,
    })
    await expect(grid).not.toHaveAttribute('aria-busy')
    await expect(bodyRowsOf(grid)[0]?.getBoundingClientRect().height).toBe(
      skeletonRowHeight,
    )
  },
}

export const ArrowKeysMoveTheCellFocus: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <TasksGrid />,
  play: async ({ canvasElement }) => {
    const titleCell = within(gridOf(canvasElement))
      .getByText(firstTask().title)
      .closest<HTMLElement>('[role="gridcell"]')
    if (!titleCell) throw new Error('The title is not inside a grid cell.')

    await userEvent.click(titleCell)
    await waitFor(() =>
      expect(titleCell.contains(document.activeElement)).toBe(true),
    )
    await userEvent.keyboard('{ArrowRight}')
    await waitFor(() =>
      expect(titleCell.contains(document.activeElement)).toBe(false),
    )
    await expect(document.activeElement).toHaveAttribute('role', 'gridcell')
    await userEvent.keyboard('{ArrowLeft}')
    await waitFor(() =>
      expect(titleCell.contains(document.activeElement)).toBe(true),
    )
  },
}

export const SelectionShowsTheActionBar: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <TasksGrid />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.queryByRole('button', { name: 'Enviar' })).toBeNull()

    const [checkbox] = canvas.getAllByRole('checkbox', {
      name: 'Selecionar registro',
    })
    if (!checkbox) throw new Error('The grid has no row checkbox.')
    await userEvent.click(checkbox)
    await expect(
      await canvas.findByRole('button', { name: 'Enviar' }),
    ).toBeVisible()

    await userEvent.click(checkbox)
    await waitFor(() =>
      expect(canvas.queryByRole('button', { name: 'Enviar' })).toBeNull(),
    )
  },
}

export const PagesKeepTheHeight: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <TasksGrid />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const grid = gridOf(canvasElement)
    await canvas.findByText(firstTask().title)
    const gridHeight = grid.getBoundingClientRect().height

    const goTo = async (name: string, page: number) => {
      await userEvent.click(canvas.getByRole('button', { name }))
      await canvas.findByText(pageOf(page)[0]?.title ?? '')
      await expect(grid.getBoundingClientRect().height).toBe(gridHeight)
    }
    await goTo('Próxima página', 2)
    await goTo('Página anterior', 1)
  },
}

export const EmptyShowsTheMessageRow: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <ComposedDataGrid {...dataGridControlArgs} empty />,
  play: async ({ canvasElement }) => {
    const grid = within(canvasElement).getByRole('grid', {
      name: 'Itens da coleção',
    })
    const rows = within(grid).getAllByRole('row')
    const messageRow = rows.find(
      (row) => row.textContent === dataGridControlArgs.emptyMessage,
    )

    await expect(messageRow).toBeDefined()
    await expect(
      within(messageRow as HTMLElement).getAllByRole('gridcell'),
    ).toHaveLength(1)
    await expect(grid.querySelector('[data-slot="data-grid-row"]')).toBeNull()
    await expect(grid).not.toHaveAttribute('aria-busy')
    await expect(grid).toHaveAttribute('aria-rowcount', String(rows.length))
    await expect(grid).toHaveAttribute('tabindex', '0')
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

const columns: DataGridColumnDef<Transaction>[] = [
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

const onEndReached = fn()

function LedgerGrid({
  endReachedThreshold,
  initialCount = PAGE,
  loadMore = false,
  loadingMore = false,
  virtualize = false,
}: Readonly<{
  endReachedThreshold?: number
  initialCount?: number
  loadMore?: boolean
  loadingMore?: boolean
  virtualize?: boolean
}>) {
  const [data, setData] = useState(() => transactionsFrom(0, initialCount))
  const [loading, setLoading] = useState(false)
  const { table } = useDataGrid<Transaction>({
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

const endReachedGridOf = (canvasElement: HTMLElement) =>
  within(canvasElement).getByRole('grid', { name: 'Extrato' })

const scrollTo = async (grid: HTMLElement, top: number) => {
  grid.scrollTop = top
  await sleep(120)
}

const scrollToEnd = (grid: HTMLElement) =>
  scrollTo(grid, grid.scrollHeight - grid.clientHeight)

const loadingMoreRows = (grid: HTMLElement) =>
  grid.querySelectorAll('[data-loading-more="true"]')

export const StaysQuietAwayFromTheEnd: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <LedgerGrid />,
  play: async ({ canvasElement }) => {
    onEndReached.mockClear()
    const grid = endReachedGridOf(canvasElement)
    await waitFor(() =>
      expect(grid.scrollHeight).toBeGreaterThan(grid.clientHeight),
    )
    await scrollTo(grid, 100)
    await expect(onEndReached).not.toHaveBeenCalled()
  },
}

export const FiresOnceWhenTheLastRowsAppear: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <LedgerGrid />,
  play: async ({ canvasElement }) => {
    onEndReached.mockClear()
    const grid = endReachedGridOf(canvasElement)
    await scrollToEnd(grid)
    await waitFor(() => expect(onEndReached).toHaveBeenCalledTimes(1))

    await scrollTo(grid, grid.scrollHeight - grid.clientHeight - 20)
    await scrollToEnd(grid)
    await expect(onEndReached).toHaveBeenCalledTimes(1)
  },
}

export const FiresAgainWhenTheDataGrows: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <LedgerGrid loadMore />,
  play: async ({ canvasElement }) => {
    onEndReached.mockClear()
    const grid = endReachedGridOf(canvasElement)
    await scrollToEnd(grid)
    await waitFor(() => expect(onEndReached).toHaveBeenCalledTimes(1))
    await waitFor(() =>
      expect(grid.querySelectorAll('[data-slot="data-grid-row"]')).toHaveLength(
        PAGE * 2,
      ),
    )

    await scrollToEnd(grid)
    await waitFor(() => expect(onEndReached).toHaveBeenCalledTimes(2))
  },
}

export const FiresRightAwayWhenTheRowsDoNotFillTheViewport: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => {
    onEndReached.mockClear()
    return <LedgerGrid initialCount={3} />
  },
  play: async () => {
    await waitFor(() => expect(onEndReached).toHaveBeenCalledTimes(1))
  },
}

export const ThresholdSetsHowManyRowsFromTheEnd: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <LedgerGrid endReachedThreshold={2} />,
  play: async ({ canvasElement }) => {
    onEndReached.mockClear()
    const grid = endReachedGridOf(canvasElement)
    const end = grid.scrollHeight - grid.clientHeight
    await scrollTo(grid, end - 8 * 36)
    await expect(onEndReached).not.toHaveBeenCalled()

    await scrollTo(grid, end - 36)
    await waitFor(() => expect(onEndReached).toHaveBeenCalledTimes(1))
  },
}

export const VirtualizedGridFiresAtTheEnd: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <LedgerGrid virtualize />,
  play: async ({ canvasElement }) => {
    onEndReached.mockClear()
    const grid = endReachedGridOf(canvasElement)
    await waitFor(() =>
      expect(grid.scrollHeight).toBeGreaterThan(grid.clientHeight),
    )
    await scrollTo(grid, 100)
    await expect(onEndReached).not.toHaveBeenCalled()

    await scrollToEnd(grid)
    await waitFor(() => expect(onEndReached).toHaveBeenCalledTimes(1))
  },
}

export const LoadingMoreRendersSkeletonRowsAfterTheLastRow: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <LedgerGrid loadingMore />,
  play: async ({ canvasElement }) => {
    const grid = endReachedGridOf(canvasElement)
    await expect(loadingMoreRows(grid)).toHaveLength(3)
    await expect(grid).toHaveAttribute('aria-busy', 'true')

    const rows = [...grid.querySelectorAll('[role="row"]')]
    const lastRealRow = [
      ...grid.querySelectorAll('[data-slot="data-grid-row"]'),
    ].at(-1)
    await expect(rows.indexOf(loadingMoreRows(grid)[0] as Element)).toBe(
      rows.indexOf(lastRealRow as Element) + 1,
    )
    await expect(grid).toHaveAttribute('aria-rowcount', String(1 + PAGE + 3))
    await expect(
      [...loadingMoreRows(grid)].map((row) =>
        row.getAttribute('aria-rowindex'),
      ),
    ).toEqual([String(PAGE + 2), String(PAGE + 3), String(PAGE + 4)])
  },
}

export const LoadingMoreSuppressesFurtherCalls: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <LedgerGrid loadingMore />,
  play: async ({ canvasElement }) => {
    onEndReached.mockClear()
    const grid = endReachedGridOf(canvasElement)
    await scrollToEnd(grid)
    await sleep(200)
    await expect(onEndReached).not.toHaveBeenCalled()
  },
}

export const VirtualizedLoadingMoreSitsBelowTheLastRow: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <LedgerGrid loadingMore virtualize />,
  play: async ({ canvasElement }) => {
    const grid = endReachedGridOf(canvasElement)
    await scrollToEnd(grid)
    await waitFor(() => expect(loadingMoreRows(grid)).toHaveLength(3))

    const lastRow = [
      ...grid.querySelectorAll('[data-slot="data-grid-row"]'),
    ].at(-1)
    const skeleton = loadingMoreRows(grid)[0]
    await expect(lastRow?.textContent).toContain(`Lançamento ${PAGE}`)
    await expect(skeleton?.getBoundingClientRect().top).toBeGreaterThanOrEqual(
      lastRow?.getBoundingClientRect().bottom ?? Number.POSITIVE_INFINITY,
    )
  },
}

const onExpandedChange = fn()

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

function QueueGrid({
  enableExpanding = true,
  expanded,
  onExpandedChange,
  pageSize,
}: Readonly<{
  enableExpanding?: boolean
  expanded?: Record<string, boolean>
  onExpandedChange?: (expanded: unknown) => void
  pageSize?: number
}>) {
  const { table } = useDataGrid<QueueTask>({
    columns: expandingColumns,
    data: queue,
    enableExpanding,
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

function ControlledQueueGrid({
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

const expandingGridOf = (canvasElement: HTMLElement) =>
  within(canvasElement).getByRole('treegrid', { name: 'Fila de tarefas' })

const expandingBodyRowsOf = (grid: HTMLElement) => [
  ...grid.querySelectorAll<HTMLElement>('[data-slot="data-grid-row"]'),
]

export const ExpandingTurnsTheGridIntoATreegrid: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <QueueGrid />,
  play: async ({ canvasElement }) => {
    const grid = expandingGridOf(canvasElement)
    await expect(grid).toHaveAttribute('role', 'treegrid')
    for (const row of expandingBodyRowsOf(grid)) {
      await expect(row).toHaveAttribute('aria-level', '1')
    }
  },
}

export const HeaderLinesUpWithExpandableTitles: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <QueueGrid />,
  play: async ({ canvasElement }) => {
    const grid = expandingGridOf(canvasElement)
    const [header] = within(grid).getAllByRole('columnheader')
    if (!header) throw new Error('The grid did not render its header.')
    const title = within(grid).getByText('Atualizar o painel de renovações')
    await expect(
      gapBetween(textStartOf(header), textStartOf(title)),
    ).toBeLessThanOrEqual(1)
  },
}

export const WithoutExpandingTheGridKeepsTheGridRole: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <QueueGrid enableExpanding={false} />,
  play: async ({ canvasElement }) => {
    const grid = within(canvasElement).getByRole('grid', {
      name: 'Fila de tarefas',
    })
    await expect(grid).toHaveAttribute('role', 'grid')
    for (const row of expandingBodyRowsOf(grid)) {
      await expect(row).not.toHaveAttribute('aria-level')
      await expect(row).not.toHaveAttribute('aria-expanded')
    }
  },
}

export const OnlyRowsWithSubTasksExposeAriaExpanded: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <QueueGrid />,
  play: async ({ canvasElement }) => {
    const rows = expandingBodyRowsOf(expandingGridOf(canvasElement))
    await expect(rows).toHaveLength(4)
    await expect(rows[0]).toHaveAttribute('aria-expanded', 'false')
    await expect(rows[1]).not.toHaveAttribute('aria-expanded')
    await expect(rows[2]).toHaveAttribute('aria-expanded', 'false')
    await expect(rows[3]).not.toHaveAttribute('aria-expanded')
  },
}

function SwappableSubRowsGrid() {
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

export const ANewGetSubRowsRebuildsTheTree: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <SwappableSubRowsGrid />,
  play: async ({ canvasElement }) => {
    const grid = expandingGridOf(canvasElement)
    await expect(expandingBodyRowsOf(grid)[0]).toHaveAttribute(
      'aria-expanded',
      'false',
    )
    await userEvent.click(
      within(canvasElement).getByRole('button', { name: 'Remover subtarefas' }),
    )
    await waitFor(() =>
      expect(expandingBodyRowsOf(grid)[0]).not.toHaveAttribute('aria-expanded'),
    )
  },
}

export const ToggleShowsSubTasksIndentedBelowTheirParent: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <QueueGrid />,
  play: async ({ canvasElement }) => {
    const grid = expandingGridOf(canvasElement)
    await userEvent.click(
      within(grid).getByRole('button', {
        name: 'Expandir subtarefas de Fechar o contrato de Atlas',
      }),
    )

    await waitFor(() => expect(expandingBodyRowsOf(grid)).toHaveLength(6))
    const rows = expandingBodyRowsOf(grid)
    await expect(rows[0]).toHaveAttribute('aria-expanded', 'true')
    await expect(rows[1]).toHaveTextContent('Revisar o contrato')
    await expect(rows[1]).toHaveAttribute('aria-level', '2')
    await expect(rows[2]).toHaveTextContent('Coletar as assinaturas')

    const indent = (row: HTMLElement | undefined) =>
      Number.parseFloat(
        row?.querySelector<HTMLElement>('[data-slot="data-grid-expand"]')?.style
          .paddingInlineStart ?? '0',
      )
    await expect(indent(rows[1])).toBeGreaterThan(indent(rows[0]))
    await expect(
      rows[1]?.querySelector('[data-slot="data-grid-expand"]'),
    ).toHaveAttribute('data-depth', '1')
  },
}

export const ToggleNameComesFromTheConsumerAndFollowsTheState: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <QueueGrid />,
  play: async ({ canvasElement }) => {
    const grid = expandingGridOf(canvasElement)
    const toggle = within(grid).getByRole('button', {
      name: 'Expandir subtarefas de Planejar o trimestre',
    })
    await expect(toggle).toHaveAttribute('aria-expanded', 'false')

    await userEvent.click(toggle)
    await expect(
      await within(grid).findByRole('button', {
        name: 'Recolher subtarefas de Planejar o trimestre',
      }),
    ).toHaveAttribute('aria-expanded', 'true')
  },
}

export const ToggleWorksFromTheKeyboard: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <QueueGrid />,
  play: async ({ canvasElement }) => {
    const grid = expandingGridOf(canvasElement)
    const toggle = within(grid).getByRole('button', {
      name: 'Expandir subtarefas de Planejar o trimestre',
    })
    toggle.focus()
    await userEvent.keyboard('{Enter}')
    await waitFor(() => expect(expandingBodyRowsOf(grid)).toHaveLength(5))
    await expect(grid).toHaveTextContent('Mapear os riscos')

    await userEvent.keyboard(' ')
    await waitFor(() => expect(expandingBodyRowsOf(grid)).toHaveLength(4))
  },
}

export const PagesCountTopLevelRowsOnly: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <QueueGrid pageSize={2} />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const grid = expandingGridOf(canvasElement)
    await expect(expandingBodyRowsOf(grid)).toHaveLength(2)
    await expect(canvas.getByText(/de 4$/)).toBeVisible()

    await userEvent.click(
      canvas.getByRole('button', {
        name: 'Expandir subtarefas de Fechar o contrato de Atlas',
      }),
    )
    await waitFor(() => expect(expandingBodyRowsOf(grid)).toHaveLength(4))
    await expect(canvas.getByText(/de 4$/)).toBeVisible()
    await expect(grid).not.toHaveTextContent('Planejar o trimestre')

    await userEvent.click(
      canvas.getByRole('button', { name: 'Próxima página' }),
    )
    await waitFor(() => expect(grid).toHaveTextContent('Planejar o trimestre'))
    await expect(expandingBodyRowsOf(grid)).toHaveLength(2)
  },
}

export const ExpandedStateCanBeControlled: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <ControlledQueueGrid onExpandedChange={onExpandedChange} />,
  play: async ({ canvasElement }) => {
    onExpandedChange.mockClear()
    const grid = expandingGridOf(canvasElement)
    await expect(grid).toHaveTextContent('Mapear os riscos')

    await userEvent.click(
      within(grid).getByRole('button', {
        name: 'Expandir subtarefas de Fechar o contrato de Atlas',
      }),
    )
    await waitFor(() =>
      expect(onExpandedChange).toHaveBeenCalledWith({
        'T-1': true,
        'T-3': true,
      }),
    )
    await waitFor(() => expect(expandingBodyRowsOf(grid)).toHaveLength(7))
  },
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
    return <span data-testid="subtotal">{sumArr(rows)}</span>
  }
  if (column.id === 'renewal') {
    const [next] = rows.map((row) => row.original.renewal).sort()
    return <span data-testid="next-renewal">{next}</span>
  }
  return null
}

function AccountsGrid({
  collapsedGroupIds,
  onCollapsedGroupIdsChange,
  pageSize,
  withGroupCells = true,
}: Readonly<{
  collapsedGroupIds?: readonly string[]
  onCollapsedGroupIdsChange?: (groupIds: readonly string[]) => void
  pageSize?: number
  withGroupCells?: boolean
}>) {
  const { table } = useDataGrid<Account>({
    columns: groupCellsColumns,
    data: accounts,
    enablePagination: pageSize !== undefined,
    enableRowSelection: true,
    getRowId: (account) => account.id,
    pageSize,
  })

  return (
    <DataGrid<Account>
      {...dataGridPtBr}
      aria-label="Contas por região"
      getRowGroup={(account) => account.region}
      table={table}
      {...(collapsedGroupIds ? { collapsedGroupIds } : {})}
      {...(onCollapsedGroupIdsChange ? { onCollapsedGroupIdsChange } : {})}
      {...(withGroupCells ? { renderGroupCell } : {})}
    />
  )
}

function CollapseAllAccounts() {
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

const groupCellsGridOf = (canvasElement: HTMLElement) =>
  within(canvasElement).getByRole('grid', { name: 'Contas por região' })

const groupRowOf = (grid: HTMLElement, region: string) => {
  const row = [
    ...grid.querySelectorAll<HTMLElement>('[data-slot="data-grid-group-row"]'),
  ].find((candidate) =>
    candidate
      .querySelector('[data-slot="data-grid-group-label"]')
      ?.textContent?.includes(region),
  )
  if (!row) throw new Error(`No group row for ${region}.`)
  return row
}

const cellOf = (row: HTMLElement, columnId: string) => {
  const cell = row.querySelector<HTMLElement>(`[data-column-id="${columnId}"]`)
  if (!cell) throw new Error(`No ${columnId} cell.`)
  return cell
}

export const GroupRowRendersACellPerColumn: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <AccountsGrid />,
  play: async ({ canvasElement }) => {
    const row = groupRowOf(groupCellsGridOf(canvasElement), 'Américas')
    const cells = within(row).getAllByRole('gridcell')
    await expect(cells.map((cell) => cell.dataset.columnId)).toEqual([
      'select',
      'name',
      'arr',
      'renewal',
    ])
    await expect(
      cells.map((cell) => cell.getAttribute('aria-colindex')),
    ).toEqual(['1', '2', '3', '4'])
  },
}

export const GroupLabelAndCountSitInTheFirstDataColumn: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <AccountsGrid />,
  play: async ({ canvasElement }) => {
    const row = groupRowOf(groupCellsGridOf(canvasElement), 'Américas')
    const first = cellOf(row, 'name')
    await expect(
      first.querySelector('[data-slot="data-grid-group-label"]'),
    ).toHaveTextContent('Américas')
    await expect(
      first.querySelector('[data-slot="data-grid-group-count"]'),
    ).toHaveTextContent('3')
    await expect(
      within(cellOf(row, 'select')).getByRole('button', {
        name: 'Recolher Américas',
      }),
    ).toHaveAttribute('aria-expanded', 'true')
  },
}

export const SubtotalsAlignUnderTheirColumns: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <AccountsGrid />,
  play: async ({ canvasElement }) => {
    const grid = groupCellsGridOf(canvasElement)
    const row = groupRowOf(grid, 'Américas')
    const bodyRow = grid.querySelector<HTMLElement>(
      '[data-slot="data-grid-row"]',
    )
    if (!bodyRow) throw new Error('The grid has no body row.')

    for (const columnId of ['select', 'name', 'arr', 'renewal']) {
      const group = cellOf(row, columnId).getBoundingClientRect()
      const body = cellOf(bodyRow, columnId).getBoundingClientRect()
      await expect(group.left).toBe(body.left)
      await expect(group.width).toBe(body.width)
    }
    await expect(within(row).getByTestId('subtotal')).toHaveTextContent('245')
    await expect(within(row).getByTestId('next-renewal')).toHaveTextContent(
      '2026-12-02',
    )
    await expect(
      within(groupRowOf(grid, 'Europa')).getByTestId('subtotal'),
    ).toHaveTextContent('260')
  },
}

export const GroupCellsReceiveTheRowsOfThePage: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <AccountsGrid pageSize={2} />,
  play: async ({ canvasElement }) => {
    const row = groupRowOf(groupCellsGridOf(canvasElement), 'Américas')
    await expect(
      cellOf(row, 'name').querySelector('[data-slot="data-grid-group-count"]'),
    ).toHaveTextContent('2')
    await expect(within(row).getByTestId('subtotal')).toHaveTextContent('200')
  },
}

export const WithoutRenderGroupCellTheGroupRowKeepsOneCell: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <AccountsGrid withGroupCells={false} />,
  play: async ({ canvasElement }) => {
    const row = groupRowOf(groupCellsGridOf(canvasElement), 'Américas')
    await expect(within(row).getAllByRole('gridcell')).toHaveLength(1)
    await expect(
      row.querySelector('[data-slot="data-grid-group-cell"]'),
    ).toBeNull()
  },
}

export const CollapseAllAndExpandAllThroughTheControlledList: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <CollapseAllAccounts />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const grid = groupCellsGridOf(canvasElement)
    const bodyRows = () =>
      grid.querySelectorAll('[data-slot="data-grid-row"]').length
    await expect(bodyRows()).toBe(5)

    await userEvent.click(
      canvas.getByRole('button', { name: 'Recolher todos' }),
    )
    await waitFor(() => expect(bodyRows()).toBe(0))
    await expect(
      grid.querySelectorAll(
        '[data-slot="data-grid-group-row"][data-collapsed]',
      ),
    ).toHaveLength(2)

    await userEvent.click(
      canvas.getByRole('button', { name: 'Expandir todos' }),
    )
    await waitFor(() => expect(bodyRows()).toBe(5))
  },
}

export const GroupChevronReportsToTheControlledList: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <CollapseAllAccounts />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.click(
      canvas.getByRole('button', { name: 'Recolher Europa' }),
    )
    await expect(
      await canvas.findByRole('button', { name: 'Expandir Europa' }),
    ).toHaveAttribute('aria-expanded', 'false')
    await expect(
      canvas.getByRole('button', { name: 'Recolher todos' }),
    ).toBeVisible()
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

const rowReorderColumns: DataGridColumnDef<RoutingRule>[] = [
  createRowDragColumn<RoutingRule>({
    getHandleLabel: (rule) => `Arrastar para reordenar a regra ${rule.name}`,
    headerLabel: 'Reordenar',
  }),
  {
    cell: ({ row }) => <span data-testid="rank">{String(row.index + 1)}</span>,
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

function RulesGrid({
  grouped = false,
  onMove,
  reorder = true,
  sorted = false,
  virtualize = false,
}: Readonly<{
  grouped?: boolean
  onMove?: (move: DataGridRowMove) => void
  reorder?: boolean
  sorted?: boolean
  virtualize?: boolean
}>) {
  const [rules, setRules] = useState(initialRules)
  const { table } = useDataGrid<RoutingRule>({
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
    <DataGrid<RoutingRule>
      {...dataGridPtBr}
      aria-label="Regras de roteamento"
      rowDragAnnouncements={announcements}
      table={table}
      virtualize={virtualize}
      {...(grouped ? { getRowGroup: (rule: RoutingRule) => rule.team } : {})}
      {...(reorder
        ? {
            onRowMove: (move: DataGridRowMove) => {
              onMove?.(move)
              setRules((current) =>
                arrayMove(current, move.fromIndex, move.toIndex),
              )
            },
          }
        : {})}
    />
  )
}

const onRowMove = fn()

const rowReorderGridOf = (canvasElement: HTMLElement) =>
  within(canvasElement).getByRole('grid', { name: 'Regras de roteamento' })

const handles = (canvasElement: HTMLElement) =>
  within(rowReorderGridOf(canvasElement)).getAllByRole('button', {
    name: /^Arrastar para reordenar/,
  })

const focusFirstHandle = async (canvasElement: HTMLElement) => {
  const [first] = handles(canvasElement)
  if (!first) throw new Error('The grid has no handle.')
  await waitFor(() => expect(first).toHaveAttribute('aria-pressed', 'false'))
  first.focus()
}

const ruleNames = (canvasElement: HTMLElement) =>
  [
    ...rowReorderGridOf(canvasElement).querySelectorAll<HTMLElement>(
      '[data-slot="data-grid-row"] [data-column-id="name"]',
    ),
  ].map((cell) => cell.textContent)

const liveRegionText = () =>
  [...document.querySelectorAll('[id^="dnd-kit-announcement"]')].at(-1)
    ?.textContent ?? ''

export const EachRowHasAHandleNamedByTheConsumer: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <RulesGrid />,
  play: async ({ canvasElement }) => {
    const grid = within(rowReorderGridOf(canvasElement))
    await expect(
      grid.getByRole('button', {
        name: 'Arrastar para reordenar a regra Clientes enterprise',
      }),
    ).toBeEnabled()
    await expect(handles(canvasElement)).toHaveLength(4)
    await expect(
      grid.getByRole('columnheader', { name: 'Reordenar' }),
    ).toBeVisible()
  },
}

export const KeyboardMovesARowAndReportsTheMove: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <RulesGrid onMove={onRowMove} />,
  play: async ({ canvasElement }) => {
    onRowMove.mockClear()
    await focusFirstHandle(canvasElement)
    await userEvent.keyboard(' ')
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
  },
}

export const RankFollowsTheNewOrder: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <RulesGrid />,
  play: async ({ canvasElement }) => {
    await focusFirstHandle(canvasElement)
    await userEvent.keyboard(' ')
    await userEvent.keyboard('{ArrowDown}{ArrowDown}')
    await userEvent.keyboard(' ')

    await waitFor(() =>
      expect(ruleNames(canvasElement)[2]).toBe('Clientes enterprise'),
    )
    const grid = within(rowReorderGridOf(canvasElement))
    await waitFor(() =>
      expect(
        grid.getAllByTestId('rank').map((rank) => rank.textContent),
      ).toEqual(['1', '2', '3', '4']),
    )
    const row = grid
      .getByText('Clientes enterprise')
      .closest<HTMLElement>('[data-slot="data-grid-row"]')
    await expect(
      within(row as HTMLElement).getByTestId('rank'),
    ).toHaveTextContent('3')
  },
}

export const EscapeCancelsTheMove: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <RulesGrid onMove={onRowMove} />,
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

export const AnnouncementsComeFromTheConsumer: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <RulesGrid />,
  play: async ({ canvasElement }) => {
    await focusFirstHandle(canvasElement)
    await userEvent.keyboard(' ')
    await waitFor(() =>
      expect(liveRegionText()).toBe('Linha r1 pega na posição 1 de 4'),
    )

    await userEvent.keyboard('{ArrowDown}')
    await userEvent.keyboard(' ')
    await waitFor(() =>
      expect(liveRegionText()).toBe('Linha r1 solta na posição 2'),
    )
    await expect(
      [...document.querySelectorAll('[id^="dnd-kit-description"]')].at(-1),
    ).toHaveTextContent('Pressione espaço para pegar a linha')
  },
}

export const HandlesAreInertWithoutAMoveHandler: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <RulesGrid reorder={false} />,
  play: async ({ canvasElement }) => {
    for (const handle of handles(canvasElement)) {
      await expect(handle).toBeDisabled()
    }
  },
}

export const HandlesAreInertWhileSorted: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <RulesGrid sorted />,
  play: async ({ canvasElement }) => {
    for (const handle of handles(canvasElement)) {
      await expect(handle).toBeDisabled()
    }
  },
}

export const HandlesAreInertWhileGrouped: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <RulesGrid grouped />,
  play: async ({ canvasElement }) => {
    for (const handle of handles(canvasElement)) {
      await expect(handle).toBeDisabled()
    }
  },
}

export const HandlesAreInertWhileVirtualized: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <RulesGrid virtualize />,
  play: async ({ canvasElement }) => {
    await waitFor(() =>
      expect(handles(canvasElement).length).toBeGreaterThan(0),
    )
    for (const handle of handles(canvasElement)) {
      await expect(handle).toBeDisabled()
    }
  },
}

export const PointerDragMovesARow: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <RulesGrid onMove={onRowMove} />,
  play: async ({ canvasElement }) => {
    onRowMove.mockClear()
    const [first] = handles(canvasElement)
    const target = within(rowReorderGridOf(canvasElement)).getByText(
      'Falhas de integração',
    )
    if (!first) throw new Error('The grid has no handle.')
    const from = first.getBoundingClientRect()
    const to = target.getBoundingClientRect()

    const center = { x: from.x + from.width / 2, y: from.y + from.height / 2 }
    const over = { x: center.x, y: to.y + to.height / 2 }
    const user = userEvent.setup({ pointerEventsCheck: 0 })
    await user.pointer({ coords: center, keys: '[MouseLeft>]', target: first })
    await user.pointer({ coords: { x: center.x, y: center.y + 12 } })
    await sleep(100)
    await user.pointer({ coords: over })
    await sleep(200)
    await user.pointer({ coords: { x: over.x, y: over.y + 2 } })
    await sleep(200)
    await user.pointer({ keys: '[/MouseLeft]' })

    await waitFor(() => expect(onRowMove).toHaveBeenCalledTimes(1))
    await expect(onRowMove.mock.calls[0]?.[0]).toMatchObject({
      fromIndex: 0,
      rowId: 'r1',
    })
  },
}

const rowsOf = (grid: HTMLElement) =>
  grid.querySelectorAll('[data-slot="data-grid-row"]')

const chipOf = (root: HTMLElement, field: string) =>
  within(root).getByRole('group', { name: `Filtro: ${field}` })

const noop = () => undefined

const changeSpy = fn()

export const PageSizeSelectorResizesThePage: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <PageSizeGrid />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const grid = canvas.getByRole('grid', { name: 'Itens' })
    await expect(rowsOf(grid)).toHaveLength(5)

    await userEvent.click(
      canvas.getByRole('button', { name: 'Próxima página' }),
    )
    await expect(
      await canvas.findByText(`2 / ${Math.ceil(gridItems.length / 5)}`),
    ).toBeVisible()

    await userEvent.click(
      canvas.getByRole('combobox', { name: 'Linhas por página' }),
    )
    await userEvent.click(await screen.findByRole('option', { name: '3' }))
    await waitFor(() => expect(rowsOf(grid)).toHaveLength(3))
    await expect(canvas.getByText(`1–3 de ${gridItems.length}`)).toBeVisible()
    await expect(
      canvas.getByText(`1 / ${Math.ceil(gridItems.length / 3)}`),
    ).toBeVisible()
  },
}

const pagedTable = (withPageSize: boolean): PaginatedTable => ({
  getPageCount: () => 3,
  getRowCount: () => 12,
  setPageIndex: noop,
  ...(withPageSize ? { setPageSize: noop } : {}),
  store: { state: { pagination: { pageIndex: 0, pageSize: 5 } } },
})

export const PageSizeSelectorNeedsOptionsAndCallback: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <div className="flex flex-col gap-4">
      <DataGridPagination
        {...dataGridPaginationPtBr}
        label="Só opções"
        pageSizeLabel="Linhas por página"
        pageSizeOptions={[5, 10]}
        table={pagedTable(false)}
      />
      <DataGridPagination
        {...dataGridPaginationPtBr}
        label="Só retorno"
        pageSizeLabel="Linhas por página"
        table={pagedTable(true)}
      />
      <DataGridPagination
        {...dataGridPaginationPtBr}
        label="Completa"
        pageSizeLabel="Linhas por página"
        pageSizeOptions={[5, 10]}
        table={pagedTable(true)}
      />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getAllByRole('combobox')).toHaveLength(1)
    const complete = canvas
      .getByRole('navigation', { name: 'Completa' })
      .closest<HTMLElement>('[data-slot="data-grid-pagination"]')
    if (!complete) throw new Error('The pagination root is missing.')
    await expect(
      within(complete).getByRole('combobox', { name: 'Linhas por página' }),
    ).toBeVisible()
    await expect(within(complete).getByText('1–5 de 12')).toBeVisible()
    await expect(
      within(complete).getByRole('button', { name: 'Primeira página' }),
    ).toBeDisabled()
    await expect(
      within(complete).getByRole('button', { name: 'Última página' }),
    ).toBeEnabled()
  },
}

export const LoadingDisablesThePagination: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <DataGridPagination
      {...dataGridPaginationPtBr}
      label="Carregando"
      loading
      pageSizeLabel="Linhas por página"
      pageSizeOptions={[5, 10]}
      table={pagedTable(true)}
    />
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(
      canvasElement.querySelector('[data-slot="data-grid-pagination"]'),
    ).toHaveAttribute('aria-busy', 'true')
    for (const button of canvas.getAllByRole('button'))
      await expect(button).toBeDisabled()
  },
}

export const FieldSearchNarrowsTheFiltersMenu: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <RenewalsGrid />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.click(canvas.getByRole('button', { name: 'Filtros' }))
    const search = await screen.findByRole('combobox', { name: 'Buscar campo' })
    await expect(await screen.findAllByRole('option')).toHaveLength(6)

    await userEvent.type(search, 'seg')
    await waitFor(() => expect(screen.getAllByRole('option')).toHaveLength(1))
    await expect(screen.getByRole('option', { name: 'Segmento' })).toBeVisible()

    await userEvent.clear(search)
    await userEvent.type(search, 'zzz')
    await expect(
      await screen.findByText('Nenhum campo encontrado.'),
    ).toBeVisible()
  },
}

export const AddedConditionKeepsEveryRowUntilItHasAValue: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <RenewalsGrid />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const grid = canvas.getByRole('grid', { name: 'Renovações' })
    await expect(rowsOf(grid)).toHaveLength(8)
    await expect(
      canvas.queryByRole('button', { name: 'Limpar filtros' }),
    ).toBeNull()

    await userEvent.click(canvas.getByRole('button', { name: 'Filtros' }))
    await userEvent.click(
      await screen.findByRole('option', { name: 'Segmento' }),
    )

    const chip = chipOf(canvasElement, 'Segmento')
    await expect(within(chip).getByRole('button', { name: 'é' })).toBeVisible()
    await expect(
      within(chip).getByRole('button', { name: 'Escolher valor' }),
    ).toBeVisible()
    await expect(rowsOf(grid)).toHaveLength(8)
    await expect(
      canvas.getByRole('button', { name: 'Limpar filtros' }),
    ).toBeVisible()
  },
}

export const ConditionValueAndOperatorFilterTheRows: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <RenewalsGrid
      initialConditions={[
        { columnId: 'segment', id: 'c1', operator: 'is', value: [] },
      ]}
    />
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const grid = canvas.getByRole('grid', { name: 'Renovações' })
    const chip = chipOf(canvasElement, 'Segmento')

    await userEvent.click(
      within(chip).getByRole('button', { name: 'Escolher valor' }),
    )
    await userEvent.click(
      await screen.findByRole('menuitemradio', { name: 'Enterprise' }),
    )
    await waitFor(() => expect(rowsOf(grid)).toHaveLength(3))
    await expect(within(grid).getByText('Acme Corp')).toBeVisible()
    await expect(within(grid).queryByText('Globex')).toBeNull()

    await userEvent.click(within(chip).getByRole('button', { name: 'é' }))
    await userEvent.click(
      await screen.findByRole('menuitemradio', { name: 'não é' }),
    )
    await waitFor(() => expect(rowsOf(grid)).toHaveLength(5))
    await expect(within(grid).queryByText('Acme Corp')).toBeNull()
    await expect(within(grid).getByText('Globex')).toBeVisible()
  },
}

export const AnyOfMatchesEachSelectedValue: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <RenewalsGrid
      initialConditions={[
        {
          columnId: 'segment',
          id: 'c1',
          operator: 'is-any-of',
          value: ['enterprise', 'smb'],
        },
      ]}
    />
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const grid = canvas.getByRole('grid', { name: 'Renovações' })
    await expect(rowsOf(grid)).toHaveLength(6)
    await expect(within(grid).queryByText('Globex')).toBeNull()

    await userEvent.click(
      within(chipOf(canvasElement, 'Segmento')).getByRole('button', {
        name: /Enterprise/,
      }),
    )
    await userEvent.click(
      await screen.findByRole('menuitemcheckbox', { name: 'Mid-market' }),
    )
    await waitFor(() => expect(rowsOf(grid)).toHaveLength(8))
  },
}

export const DateRangeIncludesBothEnds: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <RenewalsGrid
      initialConditions={[
        {
          columnId: 'renewal',
          id: 'c1',
          operator: 'between',
          value: ['2026-12-10', '2027-01-15'],
        },
      ]}
    />
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const grid = canvas.getByRole('grid', { name: 'Renovações' })
    await expect(rowsOf(grid)).toHaveLength(3)
    for (const account of ['Acme Corp', 'Globex', 'Initech']) {
      await expect(within(grid).getByText(account)).toBeVisible()
    }
    const chip = chipOf(canvasElement, 'Janela de renovação')
    await expect(within(chip).getByText('2026-12-10')).toBeVisible()
    await expect(within(chip).getByText('e')).toBeVisible()
    await expect(within(chip).getByText('2027-01-15')).toBeVisible()
  },
}

export const TextConditionFiltersWhileTyping: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <RenewalsGrid
      initialConditions={[
        { columnId: 'account', id: 'c1', operator: 'contains', value: [] },
      ]}
    />
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const grid = canvas.getByRole('grid', { name: 'Renovações' })
    await userEvent.click(
      within(chipOf(canvasElement, 'Conta')).getByRole('button', {
        name: 'Escolher valor',
      }),
    )
    await userEvent.type(
      await screen.findByRole('textbox', { name: 'Valor de Conta' }),
      'CO',
    )
    await waitFor(() => expect(rowsOf(grid)).toHaveLength(2))
    await expect(within(grid).getByText('Acme Corp')).toBeVisible()
    await expect(within(grid).getByText('Wayne Co')).toBeVisible()
  },
}

export const OrJoinMatchesAnyCondition: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <RenewalsGrid
      initialConditions={[
        { columnId: 'stage', id: 'c1', operator: 'is', value: ['closed'] },
        { columnId: 'risk', id: 'c2', operator: 'is', value: ['high'] },
      ]}
      join="or"
    />
  ),
  play: async ({ canvasElement }) => {
    const grid = within(canvasElement).getByRole('grid', { name: 'Renovações' })
    await expect(rowsOf(grid)).toHaveLength(4)
    await expect(within(grid).getByText('Stark Labs')).toBeVisible()
  },
}

export const AndJoinNeedsEveryCondition: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <RenewalsGrid
      initialConditions={[
        {
          columnId: 'segment',
          id: 'c1',
          operator: 'is',
          value: ['enterprise'],
        },
        { columnId: 'risk', id: 'c2', operator: 'is', value: ['high'] },
      ]}
    />
  ),
  play: async ({ canvasElement }) => {
    const grid = within(canvasElement).getByRole('grid', { name: 'Renovações' })
    await expect(rowsOf(grid)).toHaveLength(2)
    await expect(within(grid).getByText('Acme Corp')).toBeVisible()
    await expect(within(grid).getByText('Umbrella')).toBeVisible()
  },
}

export const RemoveFromTheActionsMenu: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <RenewalsGrid
      initialConditions={[
        { columnId: 'segment', id: 'c1', operator: 'is', value: ['smb'] },
        { columnId: 'stage', id: 'c2', operator: 'is', value: ['discovery'] },
      ]}
    />
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const grid = canvas.getByRole('grid', { name: 'Renovações' })
    await expect(rowsOf(grid)).toHaveLength(2)

    await userEvent.click(
      canvas.getByRole('button', { name: 'Ações do filtro Etapa' }),
    )
    await userEvent.click(
      await screen.findByRole('menuitem', { name: 'Remover filtro' }),
    )
    await waitFor(() => expect(rowsOf(grid)).toHaveLength(3))
    await expect(
      canvas.queryByRole('group', { name: 'Filtro: Etapa' }),
    ).toBeNull()
    await expect(chipOf(canvasElement, 'Segmento')).toBeVisible()
  },
}

export const ClearFiltersRemovesEveryCondition: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <RenewalsGrid
      initialConditions={[
        { columnId: 'segment', id: 'c1', operator: 'is', value: ['smb'] },
        { columnId: 'stage', id: 'c2', operator: 'is', value: ['discovery'] },
      ]}
    />
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const grid = canvas.getByRole('grid', { name: 'Renovações' })
    await expect(rowsOf(grid)).toHaveLength(2)

    await userEvent.click(
      canvas.getByRole('button', { name: 'Limpar filtros' }),
    )
    await waitFor(() => expect(rowsOf(grid)).toHaveLength(8))
    await expect(
      canvas.queryAllByRole('group', { name: /^Filtro:/ }),
    ).toHaveLength(0)
    await expect(
      canvas.queryByRole('button', { name: 'Limpar filtros' }),
    ).toBeNull()
  },
}

const priceTrigger = (root: HTMLElement) =>
  within(root).getByRole('button', { name: 'Preço: 349.9' })

const openPriceEditor = async (root: HTMLElement) => {
  await userEvent.click(priceTrigger(root))
  const input = await within(root).findByRole('textbox', { name: 'Preço' })
  await waitFor(() => expect(input).toHaveFocus())
  await userEvent.clear(input)
  return input
}

export const InvalidValueIsMarkedAndNotCommitted: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <InventoryGrid onCellValueChange={changeSpy} />,
  play: async ({ canvasElement }) => {
    changeSpy.mockClear()
    const canvas = within(canvasElement)
    const input = await openPriceEditor(canvasElement)
    await userEvent.type(input, '-5')

    await expect(input).toHaveAttribute('aria-invalid', 'true')
    const message = canvas.getByText(PRICE_NEGATIVE_MESSAGE)
    await expect(input).toHaveAttribute('aria-describedby', message.id)
    const cell = input.closest<HTMLElement>('[role="gridcell"]')
    await waitFor(() => expect(cell).toHaveAttribute('data-invalid'))

    await userEvent.keyboard('{Enter}')
    await expect(canvas.getByRole('textbox', { name: 'Preço' })).toBeVisible()
    await expect(canvas.getByText(PRICE_NEGATIVE_MESSAGE)).toBeVisible()
    await expect(changeSpy).not.toHaveBeenCalled()
  },
}

export const EscapeRestoresTheLastValidValue: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <InventoryGrid onCellValueChange={changeSpy} />,
  play: async ({ canvasElement }) => {
    changeSpy.mockClear()
    const canvas = within(canvasElement)
    const input = await openPriceEditor(canvasElement)
    await userEvent.type(input, '-5')
    const cell = input.closest<HTMLElement>('[role="gridcell"]')

    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(canvas.queryByRole('textbox')).toBeNull())
    await expect(priceTrigger(canvasElement)).toHaveFocus()
    await expect(canvas.queryByText(PRICE_NEGATIVE_MESSAGE)).toBeNull()
    await expect(cell).not.toHaveAttribute('data-invalid')
    await expect(changeSpy).not.toHaveBeenCalled()
  },
}

export const BlurDoesNotCommitAnInvalidValue: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <InventoryGrid onCellValueChange={changeSpy} />,
  play: async ({ canvasElement }) => {
    changeSpy.mockClear()
    const canvas = within(canvasElement)
    const input = await openPriceEditor(canvasElement)
    await userEvent.type(input, '-5')

    await userEvent.tab()
    await expect(
      canvas.getByRole('textbox', { name: 'Preço' }),
    ).toHaveAttribute('aria-invalid', 'true')
    await expect(changeSpy).not.toHaveBeenCalled()
  },
}

export const ValidValueIsCommittedOnEnter: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <InventoryGrid onCellValueChange={changeSpy} />,
  play: async ({ canvasElement }) => {
    changeSpy.mockClear()
    const canvas = within(canvasElement)
    const input = await openPriceEditor(canvasElement)
    await userEvent.type(input, '99')
    await expect(input).not.toHaveAttribute('aria-invalid')

    await userEvent.keyboard('{Enter}')
    await waitFor(() => expect(canvas.queryByRole('textbox')).toBeNull())
    await expect(changeSpy).toHaveBeenCalledTimes(1)
    await expect(changeSpy).toHaveBeenCalledWith({
      columnId: 'price',
      rowId: 'INV-1',
      value: '99',
    })
    await expect(
      canvas.getByRole('button', { name: 'Preço: 99' }),
    ).toHaveFocus()
  },
}

export const ExternalErrorMarksTheCell: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <InventoryGrid serverErrors={{ 'INV-2:sku': 'O SKU já está em uso.' }} />
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const trigger = canvas.getByRole('button', { name: 'SKU: MS-210' })
    await expect(trigger).toHaveAttribute('aria-invalid', 'true')
    const message = canvas.getByText('O SKU já está em uso.')
    await expect(trigger).toHaveAttribute('aria-describedby', message.id)
    await waitFor(() =>
      expect(trigger.closest('[role="gridcell"]')).toHaveAttribute(
        'data-invalid',
      ),
    )
    await expect(
      canvas.getByRole('button', { name: 'SKU: KB-100' }),
    ).not.toHaveAttribute('aria-invalid')
  },
}

const usagesFirstTask = () => {
  const [first] = initialTasks
  if (!first) throw new Error('The fixture has no task.')
  return first
}

export const ReleaseTasks: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <TasksGrid />,
  play: async ({ canvasElement }) => {
    const grid = within(canvasElement).getByRole('grid', {
      name: 'Tarefas do lançamento',
    })
    await expect(within(grid).getByText(usagesFirstTask().title)).toBeVisible()
    await expect(
      within(grid).getByRole('navigation', { name: 'Paginação da tabela' }),
    ).toBeInTheDocument()
  },
}

export const TasksByAssignee: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <TasksGrid grouped />,
  play: async ({ canvasElement }) => {
    const grid = within(canvasElement).getByRole('grid', {
      name: 'Tarefas do lançamento',
    })
    await expect(
      grid.querySelectorAll('[data-slot="data-grid-group-row"]').length,
    ).toBeGreaterThan(0)
  },
}

interface AnatomyRecord {
  group: string
  id: string
}

const anatomyRecords: AnatomyRecord[] = [
  { group: 'Group', id: 'a' },
  { group: 'Group', id: 'b' },
  { group: 'Another group', id: 'c' },
]

const anatomyColumns: DataGridColumnDef<AnatomyRecord>[] = [
  {
    accessorKey: 'id',
    cell: () => <Slot name="cell" />,
    header: () => <Slot name="header" />,
  },
  {
    accessorKey: 'group',
    cell: () => <Slot name="cell" />,
    header: () => <Slot name="header" />,
  },
]

function AnatomyGrid() {
  const { table } = useDataGrid<AnatomyRecord>({
    columns: anatomyColumns,
    data: anatomyRecords,
    enablePagination: true,
    getRowId: (record) => record.id,
    pageSize: 3,
  })

  return (
    <DataGrid
      {...dataGridPtBr}
      aria-label="Anatomy"
      getRowGroup={(record) => record.group}
      table={table}
    />
  )
}

export const Anatomy: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <AnatomyGrid />,
  play: async ({ canvasElement }) => {
    await expect(
      within(canvasElement).getAllByRole('columnheader'),
    ).toHaveLength(2)
    for (const slot of [
      'data-grid',
      'data-grid-header',
      'data-grid-header-row',
      'data-grid-header-cell',
      'data-grid-body',
      'data-grid-group-row',
      'data-grid-row',
      'data-grid-cell',
      'data-grid-footer',
      'data-grid-pagination',
    ]) {
      await expect(
        canvasElement.querySelector(`[data-slot="${slot}"]`),
      ).not.toBeNull()
    }
  },
}

export const GroupAndHeaderLineUpWithTheTitleColumn: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <ComposedDataGrid {...dataGridControlArgs} grouped />,
  play: async ({ canvasElement }) => {
    const grid = within(canvasElement).getByRole('grid')
    const header = within(grid).getAllByRole('columnheader')[1]
    const groupRow = grid.querySelector<HTMLElement>(
      '[data-slot="data-grid-group-row"]',
    )
    const row = grid.querySelector<HTMLElement>('[data-slot="data-grid-row"]')
    const titleCell = row?.querySelectorAll('[data-slot="data-grid-cell"]')[1]
    const label = groupRow?.querySelector('[data-slot="data-grid-group-label"]')
    const toggle = groupRow?.querySelector('button')
    const typeIcon = header?.querySelector(
      '[data-slot="data-grid-column-type-icon"]',
    )
    const checkbox = row?.querySelector('[role="checkbox"]')
    if (!(
      header &&
      groupRow &&
      titleCell &&
      label &&
      toggle &&
      typeIcon &&
      checkbox
    ))
      throw new Error('The grouped grid did not render its parts.')

    await expect(heightOf(header)).toBe(40)
    await expect(heightOf(groupRow)).toBe(40)
    await expect(
      gapBetween(startOf(typeIcon), textStartOf(titleCell)),
    ).toBeLessThanOrEqual(1)
    await expect(
      gapBetween(startOf(label), textStartOf(titleCell)),
    ).toBeLessThanOrEqual(1)
    await expect(
      gapBetween(centerXOf(toggle), centerXOf(checkbox)),
    ).toBeLessThanOrEqual(1)
    await expect(getComputedStyle(titleCell).fontWeight).toBe('500')
  },
}
