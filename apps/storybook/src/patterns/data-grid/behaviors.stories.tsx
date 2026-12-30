import {
  DataGrid,
  type DataGridCellValueChange,
  type DataGridRowMove,
} from '@tc96/patterns'
import {
  expect,
  fn,
  mocked,
  screen,
  userEvent,
  waitFor,
  within,
} from 'storybook/test'
import preview from '../../../.storybook/preview'
import { metaComponent } from '../../test-utils/meta-component'
import { sleep } from '../../test-utils/sleep'
import { initialTasks } from '../collection/fixtures/tasks'
import {
  DataGridCanvas,
  gridItems,
  PRICE_NEGATIVE_MESSAGE,
  TASK_PAGE_SIZE,
} from './data-grid-fixtures.tsx'
import {
  CollapseAllAccounts,
  ComposedDataGrid,
  ControlledQueueGrid,
  dataGridArgs,
  InventoryGrid,
  LedgerGrid,
  PageSizeGrid,
  QueueGrid,
  RenewalsGrid,
  RulesGrid,
  SwappableSubRowsGrid,
  TasksGrid,
} from './data-grid-harness.tsx'

interface BehaviorsArgs {
  onCellValueChange: (change: DataGridCellValueChange) => void
  onEndReached: () => void
  onExpandedChange: (expanded: unknown) => void
  onRowMove: (move: DataGridRowMove) => void
}
import {
  LEDGER_PAGE_SIZE,
  pagedLedgerStory,
} from '../collection/collection-harness/ledger.ts'

const meta = preview.type<{ args: BehaviorsArgs }>().meta({
  args: {
    onCellValueChange: fn(),
    onEndReached: fn(),
    onExpandedChange: fn(),
    onRowMove: fn(),
  },
  component: metaComponent<BehaviorsArgs>(DataGrid),
  decorators: [DataGridCanvas],
  render: () => <TasksGrid />,
  tags: ['!autodocs'],
  title: 'Patterns/DataGrid/Behaviors',
})

const gridOf = (canvasElement: HTMLElement) =>
  within(canvasElement).getByRole('grid', { name: 'Tarefas do lançamento' })

const firstTask = () => {
  const [first] = initialTasks
  if (!first) throw new Error('The fixture has no task.')
  return first
}

const pageOf = (page: number) =>
  initialTasks.slice((page - 1) * TASK_PAGE_SIZE, page * TASK_PAGE_SIZE)

const rowsOf = (grid: HTMLElement) => [
  ...grid.querySelectorAll<HTMLElement>('[data-slot="data-grid-row"]'),
]

export const ArrowKeysMoveTheCellFocus = meta.story({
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
})

export const SelectionShowsTheActionBar = meta.story({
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
})

export const PagesKeepTheHeight = meta.story({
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
})

export const AddRowAppendsARow = meta.story({
  render: () => (
    <ComposedDataGrid {...dataGridArgs} addRow pagination={false} />
  ),
  play: async ({ canvas }) => {
    const grid = canvas.getByRole('grid', { name: 'Itens da coleção' })
    const title = `Item ${gridItems.length + 1}`
    await expect(within(grid).queryByText(title)).toBeNull()

    await userEvent.click(
      canvas.getByRole('button', { name: 'Adicionar linha' }),
    )

    await waitFor(() => expect(rowsOf(grid)).toHaveLength(gridItems.length + 1))
    await expect(rowsOf(grid).at(-1)).toHaveTextContent(title)
  },
})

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

export const EndReachedStaysQuietAwayFromTheEnd = meta.story({
  render: ({ onEndReached }) => <LedgerGrid onEndReached={onEndReached} />,
  play: async ({ args, canvasElement }) => {
    const grid = endReachedGridOf(canvasElement)
    await waitFor(() =>
      expect(grid.scrollHeight).toBeGreaterThan(grid.clientHeight),
    )
    await scrollTo(grid, 100)
    await expect(args.onEndReached).not.toHaveBeenCalled()
  },
})

export const EndReachedFiresOncePerDataLength = meta.story({
  render: ({ onEndReached }) => <LedgerGrid onEndReached={onEndReached} />,
  play: async ({ args, canvasElement }) => {
    const grid = endReachedGridOf(canvasElement)
    await scrollToEnd(grid)
    await waitFor(() => expect(args.onEndReached).toHaveBeenCalledTimes(1))

    await scrollTo(grid, grid.scrollHeight - grid.clientHeight - 20)
    await scrollToEnd(grid)
    await expect(args.onEndReached).toHaveBeenCalledTimes(1)
  },
})

export const EndReachedFiresAgainWhenTheDataGrows = meta.story({
  ...pagedLedgerStory,
  render: ({ onEndReached }) => (
    <LedgerGrid loadMore onEndReached={onEndReached} />
  ),
  play: async ({ args, canvasElement }) => {
    const grid = endReachedGridOf(canvasElement)
    await scrollToEnd(grid)
    await waitFor(() => expect(args.onEndReached).toHaveBeenCalledTimes(1))
    await waitFor(() =>
      expect(grid.querySelectorAll('[data-slot="data-grid-row"]')).toHaveLength(
        LEDGER_PAGE_SIZE * 2,
      ),
    )

    await scrollToEnd(grid)
    await waitFor(() => expect(args.onEndReached).toHaveBeenCalledTimes(2))
  },
})

export const ThresholdSetsHowEarlyTheEndIsReached = meta.story({
  render: ({ onEndReached }) => (
    <LedgerGrid endReachedThreshold={2} onEndReached={onEndReached} />
  ),
  play: async ({ args, canvasElement }) => {
    const grid = endReachedGridOf(canvasElement)
    const end = grid.scrollHeight - grid.clientHeight
    await scrollTo(grid, end - 8 * 36)
    await expect(args.onEndReached).not.toHaveBeenCalled()

    await scrollTo(grid, end - 36)
    await waitFor(() => expect(args.onEndReached).toHaveBeenCalledTimes(1))
  },
})

export const VirtualizedGridReachesTheEnd = meta.story({
  render: ({ onEndReached }) => (
    <LedgerGrid virtualize onEndReached={onEndReached} />
  ),
  play: async ({ args, canvasElement }) => {
    const grid = endReachedGridOf(canvasElement)
    await waitFor(() =>
      expect(grid.scrollHeight).toBeGreaterThan(grid.clientHeight),
    )
    await scrollTo(grid, 100)
    await expect(args.onEndReached).not.toHaveBeenCalled()

    await scrollToEnd(grid)
    await waitFor(() => expect(args.onEndReached).toHaveBeenCalledTimes(1))
  },
})

export const LoadingMoreHoldsTheEndReached = meta.story({
  render: ({ onEndReached }) => (
    <LedgerGrid loadingMore onEndReached={onEndReached} />
  ),
  play: async ({ args, canvasElement }) => {
    const grid = endReachedGridOf(canvasElement)
    await scrollToEnd(grid)
    await sleep(200)
    await expect(args.onEndReached).not.toHaveBeenCalled()
  },
})

export const VirtualizedLoadingRowsFollowTheLastRow = meta.story({
  render: ({ onEndReached }) => (
    <LedgerGrid loadingMore virtualize onEndReached={onEndReached} />
  ),
  play: async ({ canvasElement }) => {
    const grid = endReachedGridOf(canvasElement)
    await scrollToEnd(grid)
    await waitFor(() => expect(loadingMoreRows(grid)).toHaveLength(3))

    const lastRow = [
      ...grid.querySelectorAll('[data-slot="data-grid-row"]'),
    ].at(-1)
    const skeleton = loadingMoreRows(grid)[0]
    await expect(lastRow?.textContent).toContain(
      `Lançamento ${LEDGER_PAGE_SIZE}`,
    )
    await expect(skeleton?.getBoundingClientRect().top).toBeGreaterThanOrEqual(
      lastRow?.getBoundingClientRect().bottom ?? Number.POSITIVE_INFINITY,
    )
  },
})

const expandingGridOf = (canvasElement: HTMLElement) =>
  within(canvasElement).getByRole('treegrid', { name: 'Fila de tarefas' })

export const NewGetSubRowsRebuildsTheTree = meta.story({
  render: () => <SwappableSubRowsGrid />,
  play: async ({ canvasElement }) => {
    const grid = expandingGridOf(canvasElement)
    await expect(rowsOf(grid)[0]).toHaveAttribute('aria-expanded', 'false')
    await userEvent.click(
      within(canvasElement).getByRole('button', { name: 'Remover subtarefas' }),
    )
    await waitFor(() =>
      expect(rowsOf(grid)[0]).not.toHaveAttribute('aria-expanded'),
    )
  },
})

export const ToggleShowsTheSubRowsIndented = meta.story({
  render: () => <QueueGrid />,
  play: async ({ canvasElement }) => {
    const grid = expandingGridOf(canvasElement)
    await userEvent.click(
      within(grid).getByRole('button', {
        name: 'Expandir subtarefas de Fechar o contrato de Atlas',
      }),
    )

    await waitFor(() => expect(rowsOf(grid)).toHaveLength(6))
    const rows = rowsOf(grid)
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
})

export const EnterAndSpaceToggleASubTree = meta.story({
  render: () => <QueueGrid />,
  play: async ({ canvasElement }) => {
    const grid = expandingGridOf(canvasElement)
    const toggle = within(grid).getByRole('button', {
      name: 'Expandir subtarefas de Planejar o trimestre',
    })
    toggle.focus()
    await expect(toggle).toHaveFocus()

    await userEvent.keyboard('{Enter}')
    await waitFor(() => expect(rowsOf(grid)).toHaveLength(5))
    await expect(grid).toHaveTextContent('Mapear os riscos')
    await expect(toggle).toHaveAccessibleName(
      'Recolher subtarefas de Planejar o trimestre',
    )

    await userEvent.keyboard(' ')
    await waitFor(() => expect(rowsOf(grid)).toHaveLength(4))
    await expect(toggle).toHaveAccessibleName(
      'Expandir subtarefas de Planejar o trimestre',
    )
  },
})

export const PagesCountTopLevelRows = meta.story({
  render: () => <QueueGrid pageSize={2} />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const grid = expandingGridOf(canvasElement)
    await expect(rowsOf(grid)).toHaveLength(2)
    await expect(canvas.getByText(/de 4$/)).toBeVisible()

    await userEvent.click(
      canvas.getByRole('button', {
        name: 'Expandir subtarefas de Fechar o contrato de Atlas',
      }),
    )
    await waitFor(() => expect(rowsOf(grid)).toHaveLength(4))
    await expect(canvas.getByText(/de 4$/)).toBeVisible()
    await expect(grid).not.toHaveTextContent('Planejar o trimestre')

    await userEvent.click(
      canvas.getByRole('button', { name: 'Próxima página' }),
    )
    await waitFor(() => expect(grid).toHaveTextContent('Planejar o trimestre'))
    await expect(rowsOf(grid)).toHaveLength(2)
  },
})

export const ReportsTheExpandedRowsToItsOwner = meta.story({
  render: ({ onExpandedChange }) => (
    <ControlledQueueGrid onExpandedChange={onExpandedChange} />
  ),
  play: async ({ args, canvasElement }) => {
    const grid = expandingGridOf(canvasElement)
    await expect(grid).toHaveTextContent('Mapear os riscos')

    await userEvent.click(
      within(grid).getByRole('button', {
        name: 'Expandir subtarefas de Fechar o contrato de Atlas',
      }),
    )
    await waitFor(() =>
      expect(args.onExpandedChange).toHaveBeenCalledWith({
        'T-1': true,
        'T-3': true,
      }),
    )
    await waitFor(() => expect(rowsOf(grid)).toHaveLength(7))
  },
})

const groupCellsGridOf = (canvasElement: HTMLElement) =>
  within(canvasElement).getByRole('grid', { name: 'Contas por região' })

export const CollapsesEveryGroupFromOutside = meta.story({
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
})

export const ChevronCollapsesItsGroup = meta.story({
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
})

const rowReorderGridOf = (canvasElement: HTMLElement) =>
  within(canvasElement).getByRole('grid', { name: 'Regras de roteamento' })

const handles = (canvasElement: HTMLElement) =>
  within(rowReorderGridOf(canvasElement)).getAllByRole('button', {
    name: /^Arrastar para reordenar/,
  })

const focusFirstHandle = async (canvasElement: HTMLElement) => {
  await waitFor(() =>
    expect(handles(canvasElement)[0]).toHaveAttribute('aria-pressed', 'false'),
  )
  const [first] = handles(canvasElement)
  if (!first) throw new Error('The grid has no handle.')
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

export const KeyboardMovesARow = meta.story({
  render: ({ onRowMove }) => <RulesGrid onRowMove={onRowMove} />,
  play: async ({ args, canvasElement }) => {
    await focusFirstHandle(canvasElement)
    await userEvent.keyboard(' ')
    await userEvent.keyboard('{ArrowDown}')
    await userEvent.keyboard(' ')

    await waitFor(() => expect(args.onRowMove).toHaveBeenCalledTimes(1))
    await expect(args.onRowMove).toHaveBeenCalledWith({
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
    await expect(
      rowsOf(rowReorderGridOf(canvasElement)).map(
        (row) => row.querySelector('[data-column-id="rank"]')?.textContent,
      ),
    ).toEqual(['1', '2', '3', '4'])
    await expect(ruleNames(canvasElement)[1]).toBe('Clientes enterprise')
  },
})

export const EscapeCancelsAMove = meta.story({
  render: ({ onRowMove }) => <RulesGrid onRowMove={onRowMove} />,
  play: async ({ args, canvasElement }) => {
    await focusFirstHandle(canvasElement)
    await userEvent.keyboard(' ')
    await userEvent.keyboard('{ArrowDown}')
    await userEvent.keyboard('{Escape}')

    await waitFor(() => expect(liveRegionText()).toContain('cancelado'))
    await expect(args.onRowMove).not.toHaveBeenCalled()
    await expect(ruleNames(canvasElement)[0]).toBe('Clientes enterprise')
  },
})

export const AnnouncesAKeyboardMove = meta.story({
  render: ({ onRowMove }) => <RulesGrid onRowMove={onRowMove} />,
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
})

export const PointerDragMovesARow = meta.story({
  render: ({ onRowMove }) => <RulesGrid onRowMove={onRowMove} />,
  play: async ({ args, canvasElement }) => {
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

    await waitFor(() => expect(args.onRowMove).toHaveBeenCalledTimes(1))
    await expect(mocked(args.onRowMove).mock.calls[0]?.[0]).toMatchObject({
      fromIndex: 0,
      rowId: 'r1',
    })
  },
})

export const PageSizeSelectorResizesThePage = meta.story({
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
})

const chipOf = (root: HTMLElement, field: string) =>
  within(root).getByRole('group', { name: `Filtro: ${field}` })

export const FieldSearchNarrowsTheFiltersMenu = meta.story({
  render: () => <RenewalsGrid />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.click(canvas.getByRole('button', { name: 'Filtros' }))
    const search = await screen.findByRole('combobox', { name: 'Buscar campo' })
    await expect(await screen.findAllByRole('option')).toHaveLength(6)

    await userEvent.type(search, 'seg')
    await waitFor(() => expect(screen.getAllByRole('option')).toHaveLength(1))
    const segment = screen.getByRole('option', { name: 'Segmento' })
    await waitFor(() => expect(segment).toBeVisible())

    await userEvent.clear(search)
    await userEvent.type(search, 'zzz')
    await expect(
      await screen.findByText('Nenhum campo encontrado.'),
    ).toBeVisible()
  },
})

export const AddedConditionKeepsEveryRowUntilItHasAValue = meta.story({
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
})

export const ConditionValueAndOperatorFilterTheRows = meta.story({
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
})

export const AnyOfMatchesEachSelectedValue = meta.story({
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
})

export const TextConditionFiltersWhileTyping = meta.story({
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
})

export const ActionsMenuRemovesACondition = meta.story({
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
})

export const ClearFiltersRemovesEveryCondition = meta.story({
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
})

const priceTrigger = (root: HTMLElement) =>
  within(root).getByRole('button', { name: 'Preço: 349.9' })

const openPriceEditor = async (root: HTMLElement) => {
  await userEvent.click(priceTrigger(root))
  const input = await within(root).findByRole('textbox', { name: 'Preço' })
  await waitFor(() => expect(input).toHaveFocus())
  await userEvent.clear(input)
  return input
}

export const InvalidEditIsNotCommitted = meta.story({
  render: ({ onCellValueChange }) => (
    <InventoryGrid onCellValueChange={onCellValueChange} />
  ),
  play: async ({ args, canvasElement }) => {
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
    await expect(args.onCellValueChange).not.toHaveBeenCalled()
  },
})

export const EscapeRestoresTheLastValidValue = meta.story({
  render: ({ onCellValueChange }) => (
    <InventoryGrid onCellValueChange={onCellValueChange} />
  ),
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement)
    const input = await openPriceEditor(canvasElement)
    await userEvent.type(input, '-5')
    const cell = input.closest<HTMLElement>('[role="gridcell"]')

    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(canvas.queryByRole('textbox')).toBeNull())
    await expect(priceTrigger(canvasElement)).toHaveFocus()
    await expect(canvas.queryByText(PRICE_NEGATIVE_MESSAGE)).toBeNull()
    await expect(cell).not.toHaveAttribute('data-invalid')
    await expect(args.onCellValueChange).not.toHaveBeenCalled()
  },
})

export const BlurDoesNotCommitAnInvalidValue = meta.story({
  render: ({ onCellValueChange }) => (
    <InventoryGrid onCellValueChange={onCellValueChange} />
  ),
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement)
    const input = await openPriceEditor(canvasElement)
    await userEvent.type(input, '-5')

    await userEvent.tab()
    await expect(
      canvas.getByRole('textbox', { name: 'Preço' }),
    ).toHaveAttribute('aria-invalid', 'true')
    await expect(args.onCellValueChange).not.toHaveBeenCalled()
  },
})

export const EnterCommitsAnEdit = meta.story({
  render: ({ onCellValueChange }) => (
    <InventoryGrid onCellValueChange={onCellValueChange} />
  ),
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement)
    const input = await openPriceEditor(canvasElement)
    await userEvent.type(input, '99')
    await expect(input).not.toHaveAttribute('aria-invalid')

    await userEvent.keyboard('{Enter}')
    await waitFor(() => expect(canvas.queryByRole('textbox')).toBeNull())
    await expect(args.onCellValueChange).toHaveBeenCalledTimes(1)
    await expect(args.onCellValueChange).toHaveBeenCalledWith({
      columnId: 'price',
      rowId: 'INV-1',
      value: '99',
    })
    await expect(
      canvas.getByRole('button', { name: 'Preço: 99' }),
    ).toHaveFocus()
  },
})
