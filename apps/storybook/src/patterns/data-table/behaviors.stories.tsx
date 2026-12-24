import {
  DataTable,
  type DataTableCellValueChange,
  type DataTableRowMove,
} from '@tc96/patterns'
import { expect, fn, screen, userEvent, waitFor, within } from 'storybook/test'
import preview from '../../../.storybook/preview'
import { gapBetween, startOf, textStartOf } from '../../test-utils/edges'
import { metaComponent } from '../../test-utils/meta-component'
import { sleep } from '../../test-utils/sleep'
import { initialTasks, type Task } from '../collection/fixtures/tasks'
import {
  AccountsTable,
  CollapseAllAccounts,
  ComposedDataTable,
  ControlledQueueTable,
  DataTableCanvas,
  type DataTableStoryArgs,
  dataTableArgs,
  FilteredMembersTable,
  InventoryTable,
  InvoicesTable,
  LEDGER_PAGE_SIZE,
  LedgerTable,
  LOAD_DELAY,
  LoadingTasksTable,
  MembersTable,
  type MembersTableProps,
  PRICE_MESSAGE,
  QueueTable,
  RulesTable,
  SwappableSubRowsTable,
  TASK_PAGE_SIZE,
  TasksTable,
} from './data-table-fixtures'

interface BehaviorsArgs
  extends DataTableStoryArgs, Required<MembersTableProps> {
  onCellValueChange: (change: DataTableCellValueChange) => void
  onCollapsedChange: (groups: readonly string[]) => void
  onEndReached: () => void
  onExpandedChange: (expanded: unknown) => void
  onOpen: (task: Task) => void
  onRowMove: (move: DataTableRowMove) => void
}

const meta = preview.type<{ args: BehaviorsArgs }>().meta({
  args: {
    ...dataTableArgs,
    onCellValueChange: fn(),
    onCollapsedChange: fn(),
    onColumnVisibilityChange: fn(),
    onDensityChange: fn(),
    onEndReached: fn(),
    onExpandedChange: fn(),
    onOpen: fn(),
    onRowMove: fn(),
    onSortingChange: fn(),
  },
  component: metaComponent<BehaviorsArgs>(DataTable),
  decorators: [DataTableCanvas],
  render: ({ density, description, empty, emptyMessage, selection }) => (
    <ComposedDataTable
      density={density}
      description={description}
      empty={empty}
      emptyMessage={emptyMessage}
      selection={selection}
    />
  ),
  tags: ['!autodocs'],
  title: 'Patterns/DataTable/Behaviors',
})

const tableOf = (canvasElement: HTMLElement, name = 'Tarefas do lançamento') =>
  within(canvasElement).getByRole('table', { name })

const bodyRowsOf = (table: HTMLElement) => [
  ...table.querySelectorAll<HTMLElement>('tbody tr'),
]

const rowHeightOf = (table: HTMLElement) =>
  bodyRowsOf(table)[0]?.getBoundingClientRect().height ?? 0

const cellTexts = (table: HTMLElement, column = 0) =>
  bodyRowsOf(table).map(
    (row) => row.querySelectorAll('td')[column]?.textContent,
  )

const pageOf = (page: number) =>
  initialTasks.slice((page - 1) * TASK_PAGE_SIZE, page * TASK_PAGE_SIZE)

const firstTwo = () => {
  const [first, second] = pageOf(1)
  if (!(first && second)) throw new Error('The fixture has fewer tasks.')
  return [first, second] as const
}

const closeMenus = async () => {
  await userEvent.keyboard('{Escape}')
  await userEvent.keyboard('{Escape}')
  await waitFor(() => expect(screen.queryByRole('menu')).toBeNull())
}

const openViewSettings = async (canvasElement: HTMLElement, item: string) => {
  await userEvent.click(
    within(canvasElement).getByRole('button', { name: 'Exibição' }),
  )
  await userEvent.click(await screen.findByRole('menuitem', { name: item }))
}

export const LoadingRowsAreAnnounced = meta.story({
  render: () => <TasksTable loading />,
  play: async ({ canvas, canvasElement }) => {
    const statuses = canvas.getAllByRole('status')
    await expect(statuses).toHaveLength(
      bodyRowsOf(tableOf(canvasElement)).length,
    )
    for (const status of statuses) {
      await expect(status).toHaveTextContent('Carregando linha')
    }
  },
})

export const LoadingKeepsTheRowHeight = meta.story({
  render: () => <LoadingTasksTable />,
  play: async ({ canvas, canvasElement }) => {
    const table = tableOf(canvasElement)
    const [first] = firstTwo()
    await expect(canvas.getAllByRole('status')).toHaveLength(TASK_PAGE_SIZE)
    const skeletonRowHeight = rowHeightOf(table)

    await canvas.findByRole(
      'checkbox',
      { name: `Selecionar ${first.title}` },
      { timeout: LOAD_DELAY * 2 },
    )
    await expect(rowHeightOf(table)).toBe(skeletonRowHeight)
  },
})

export const RowsTakeTheMediumHeightByDefault = meta.story({
  play: async ({ canvasElement }) => {
    for (const row of bodyRowsOf(tableOf(canvasElement))) {
      await expect(row.getBoundingClientRect().height).toBe(44)
    }
  },
})

export const DescriptionGrowsTheRow = meta.story({
  args: { description: true },
  play: async ({ canvas, canvasElement }) => {
    const [first] = firstTwo()
    await expect(
      canvas.getByText(first.description, { exact: false }),
    ).toBeVisible()
    await expect(rowHeightOf(tableOf(canvasElement))).toBeGreaterThan(44)
  },
})

export const RowOpensFromAPlainArea = meta.story({
  render: ({ onOpen }) => <TasksTable onOpen={onOpen} />,
  play: async ({ args, canvasElement }) => {
    const [first] = firstTwo()
    const plainCell = bodyRowsOf(tableOf(canvasElement))[0]?.querySelectorAll(
      'td',
    )[1]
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
})

export const RowThatCannotOpenIgnoresClicks = meta.story({
  render: ({ onOpen }) => (
    <TasksTable
      canOpen={(task) => task.id !== firstTwo()[1].id}
      onOpen={onOpen}
    />
  ),
  play: async ({ args, canvas, canvasElement }) => {
    const [first, second] = firstTwo()
    await expect(
      canvas.getByRole('button', { name: `Abrir ${first.title}` }),
    ).toBeVisible()
    await expect(
      canvas.queryByRole('button', { name: `Abrir ${second.title}` }),
    ).toBeNull()

    const plainCell = bodyRowsOf(tableOf(canvasElement))[1]?.querySelectorAll(
      'td',
    )[1]
    if (!plainCell) throw new Error('The second row has no second cell.')
    await userEvent.click(plainCell)
    await expect(args.onOpen).not.toHaveBeenCalled()
  },
})

export const RowThatCannotOpenIsStillSelectable = meta.story({
  render: ({ onOpen }) => (
    <TasksTable
      canOpen={(task) => task.id !== firstTwo()[1].id}
      onOpen={onOpen}
    />
  ),
  play: async ({ canvas }) => {
    const checkbox = canvas.getByRole('checkbox', {
      name: `Selecionar ${firstTwo()[1].title}`,
    })
    await userEvent.click(checkbox)
    await expect(checkbox).toBeChecked()
  },
})

export const CellControlsKeepTheirClick = meta.story({
  render: ({ onOpen }) => <TasksTable onOpen={onOpen} />,
  play: async ({ args, canvas }) => {
    const checkbox = canvas.getByRole('checkbox', {
      name: `Selecionar ${firstTwo()[1].title}`,
    })
    await userEvent.click(checkbox)
    await expect(checkbox).toBeChecked()

    const firstStatus = () =>
      canvas.getAllByRole('combobox', { name: /^Status/ })[0] as HTMLElement
    await userEvent.click(firstStatus())
    await userEvent.click(
      await screen.findByRole('option', { name: 'Em revisão' }),
    )
    await waitFor(() =>
      expect(firstStatus()).toHaveAccessibleName(/Em revisão/),
    )
    await waitFor(() => expect(screen.queryByRole('listbox')).toBeNull())
    await expect(args.onOpen).not.toHaveBeenCalled()
  },
})

export const FooterAggregatesEveryPage = meta.story({
  render: () => <TasksTable />,
  play: async ({ canvas, canvasElement }) => {
    await expect(bodyRowsOf(tableOf(canvasElement))).toHaveLength(
      TASK_PAGE_SIZE,
    )
    await expect(initialTasks.length).toBeGreaterThan(TASK_PAGE_SIZE)
    await expect(
      canvas.getByRole('button', { name: /^Contagem / }),
    ).toHaveTextContent(String(initialTasks.length))
  },
})

export const FooterMenuChangesTheAggregation = meta.story({
  render: () => <TasksTable />,
  play: async ({ canvas }) => {
    await userEvent.click(canvas.getByRole('button', { name: /^Soma / }))
    await userEvent.click(
      await screen.findByRole('menuitemradio', { name: 'Contagem' }),
    )
    await closeMenus()
    const counts = canvas.getAllByRole('button', { name: /^Contagem / })
    await expect(counts).toHaveLength(2)
    await expect(counts[1]).toHaveTextContent(String(initialTasks.length))
  },
})

export const HidesAColumnFromTheMenu = meta.story({
  render: () => <TasksTable />,
  play: async ({ canvas, canvasElement }) => {
    await expect(
      canvas.getByRole('columnheader', { name: 'Prioridade' }),
    ).toBeVisible()
    await openViewSettings(canvasElement, 'Colunas')
    await userEvent.click(
      await screen.findByRole('menuitemcheckbox', {
        name: /Prioridade|priority/,
      }),
    )
    await closeMenus()
    await expect(
      canvas.queryByRole('columnheader', { name: 'Prioridade' }),
    ).toBeNull()
  },
})

export const PagesKeepTheHeight = meta.story({
  render: () => <TasksTable />,
  play: async ({ canvas, canvasElement }) => {
    const table = tableOf(canvasElement)
    const tableHeight = table.getBoundingClientRect().height

    await userEvent.click(
      canvas.getByRole('button', { name: 'Próxima página' }),
    )
    await canvas.findByRole('button', { name: `Abrir ${pageOf(2)[0]?.title}` })
    await expect(table.getBoundingClientRect().height).toBe(tableHeight)
  },
})

export const EmptyMessageSpansEveryColumn = meta.story({
  args: { empty: true },
  play: async ({ canvas, canvasElement }) => {
    const message = canvas.getByRole('cell', {
      name: dataTableArgs.emptyMessage,
    })
    await expect(message).toBeVisible()
    await expect(bodyRowsOf(tableOf(canvasElement))).toHaveLength(1)
    await expect(message).toHaveAttribute(
      'colspan',
      String(canvas.getAllByRole('columnheader').length),
    )
  },
})

const contentEndOf = (cell: HTMLElement) => {
  const range = document.createRange()
  range.selectNodeContents(cell)
  return range.getBoundingClientRect().right
}

const innerEndOf = (cell: HTMLElement) =>
  cell.getBoundingClientRect().right -
  Number.parseFloat(getComputedStyle(cell).paddingInlineEnd)

export const EndColumnAlignsHeaderAndBody = meta.story({
  render: () => <InvoicesTable />,
  play: async ({ canvas }) => {
    const header = canvas.getByRole('columnheader', { name: 'Valor' })
    const [amount] = canvas.getAllByTestId('amount')
    const cell = amount?.closest('td')
    if (!(amount && cell)) throw new Error('The amount cell is missing.')

    await expect(contentEndOf(header)).toBeCloseTo(innerEndOf(header), 0)
    await expect(contentEndOf(amount)).toBeCloseTo(innerEndOf(cell), 0)
  },
})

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

const waitForOverflow = (viewport: HTMLElement) =>
  waitFor(() =>
    expect(viewport.scrollHeight).toBeGreaterThan(viewport.clientHeight),
  )

export const EndReachedStaysQuietAwayFromTheEnd = meta.story({
  render: ({ onEndReached }) => <LedgerTable onEndReached={onEndReached} />,
  play: async ({ args, canvasElement }) => {
    const viewport = viewportOf(canvasElement)
    await waitForOverflow(viewport)
    await scrollTo(viewport, 40)
    await expect(args.onEndReached).not.toHaveBeenCalled()
  },
})

export const EndReachedFiresOncePerDataLength = meta.story({
  render: ({ onEndReached }) => (
    <LedgerTable loadMore onEndReached={onEndReached} />
  ),
  play: async ({ args, canvas, canvasElement }) => {
    const viewport = viewportOf(canvasElement)
    await waitForOverflow(viewport)
    await scrollToEnd(viewport)
    await canvas.findByText(`Lançamento ${LEDGER_PAGE_SIZE * 2}`)
    await expect(args.onEndReached).toHaveBeenCalledTimes(1)

    await scrollToEnd(viewport)
    await canvas.findByText(`Lançamento ${LEDGER_PAGE_SIZE * 3}`)
    await expect(args.onEndReached).toHaveBeenCalledTimes(2)
  },
})

export const EndReachedFiresWhenTheRowsDoNotFillTheViewport = meta.story({
  render: ({ onEndReached }) => (
    <LedgerTable initialCount={3} onEndReached={onEndReached} />
  ),
  play: async ({ args }) => {
    await waitFor(() => expect(args.onEndReached).toHaveBeenCalled())
    await expect(args.onEndReached).toHaveBeenCalledOnce()
  },
})

export const LoadingMoreAppendsSkeletonRows = meta.story({
  render: () => <LedgerTable loadingMore />,
  play: async ({ canvas, canvasElement }) => {
    const rows = bodyRowsOf(tableOf(canvasElement, 'Extrato'))
    await expect(rows).toHaveLength(LEDGER_PAGE_SIZE + 3)
    await expect(
      canvas.getAllByRole('status').map((status) => status.closest('tr')),
    ).toEqual(rows.slice(LEDGER_PAGE_SIZE))
  },
})

export const LoadingMoreHoldsTheEndReached = meta.story({
  render: ({ onEndReached }) => (
    <LedgerTable loadingMore onEndReached={onEndReached} />
  ),
  play: async ({ args, canvasElement }) => {
    const viewport = viewportOf(canvasElement)
    await waitForOverflow(viewport)
    await scrollToEnd(viewport)
    await expect(viewport.scrollTop).toBeGreaterThan(0)
    await expect(args.onEndReached).not.toHaveBeenCalled()
  },
})

export const ExpandableRowsKeepTheTableRole = meta.story({
  render: () => <QueueTable />,
  play: async ({ canvas }) => {
    const table = canvas.getByRole('table', { name: 'Fila de tarefas' })
    for (const row of within(table).getAllByRole('row')) {
      await expect(row).not.toHaveAttribute('aria-expanded')
      await expect(row).not.toHaveAttribute('aria-level')
    }
  },
})

export const HeaderLinesUpWithExpandableTitles = meta.story({
  render: () => <QueueTable />,
  play: async ({ canvas }) => {
    await expect(
      gapBetween(
        textStartOf(canvas.getByRole('columnheader', { name: 'Tarefa' })),
        textStartOf(canvas.getByText('Atualizar o painel de renovações')),
      ),
    ).toBeLessThanOrEqual(1)
  },
})

export const NewGetSubRowsRebuildsTheTree = meta.story({
  render: () => <SwappableSubRowsTable />,
  play: async ({ canvas }) => {
    await expect(
      canvas.getAllByRole('button', { name: /^Expandir subtarefas/ }),
    ).toHaveLength(2)
    await userEvent.click(
      canvas.getByRole('button', { name: 'Remover subtarefas' }),
    )
    await expect(
      canvas.queryAllByRole('button', { name: /^Expandir subtarefas/ }),
    ).toHaveLength(0)
  },
})

export const ToggleShowsTheSubRowsIndented = meta.story({
  render: () => <QueueTable />,
  play: async ({ canvas, canvasElement }) => {
    await userEvent.click(
      canvas.getByRole('button', {
        name: 'Expandir subtarefas de Fechar o contrato de Atlas',
      }),
    )
    await canvas.findByText('Revisar o contrato')
    await expect(cellTexts(tableOf(canvasElement, 'Fila de tarefas'))).toEqual([
      'Fechar o contrato de Atlas',
      'Revisar o contrato',
      'Coletar as assinaturas',
      'Atualizar o painel de renovações',
      'Planejar o trimestre',
      'Enviar o resumo semanal',
    ])
    await expect(
      textStartOf(canvas.getByText('Revisar o contrato')),
    ).toBeGreaterThan(
      textStartOf(canvas.getByText('Fechar o contrato de Atlas')),
    )
  },
})

export const ReportsACollapsedRowToItsOwner = meta.story({
  render: ({ onExpandedChange }) => (
    <ControlledQueueTable onExpandedChange={onExpandedChange} />
  ),
  play: async ({ args, canvas }) => {
    await expect(canvas.getByText('Mapear os riscos')).toBeVisible()
    await userEvent.click(
      canvas.getByRole('button', {
        name: 'Recolher subtarefas de Planejar o trimestre',
      }),
    )
    await expect(args.onExpandedChange).toHaveBeenCalledWith({})
    await expect(canvas.queryByText('Mapear os riscos')).toBeNull()
  },
})

export const PagesCountTopLevelRows = meta.story({
  render: () => <QueueTable expanded={{ 'T-1': true }} pageSize={2} />,
  play: async ({ canvasElement }) => {
    await expect(cellTexts(tableOf(canvasElement, 'Fila de tarefas'))).toEqual([
      'Fechar o contrato de Atlas',
      'Revisar o contrato',
      'Coletar as assinaturas',
      'Atualizar o painel de renovações',
    ])
  },
})

const accountNames = (canvasElement: HTMLElement) =>
  [
    ...tableOf(canvasElement, 'Contas por região').querySelectorAll(
      'tbody tr[data-slot="table-row"]',
    ),
  ].map((row) => row.querySelector('td')?.textContent)

export const EachRunOpensAGroup = meta.story({
  render: () => <AccountsTable />,
  play: async ({ canvas }) => {
    await expect(
      canvas.getAllByRole('rowheader').map((header) => header.textContent),
    ).toEqual(['América2', 'Europa2', 'Ásia1'])
    const europe = canvas
      .getByRole('rowheader', { name: /Europa/ })
      .closest('tbody')
    if (!europe) throw new Error('The group header is outside a body.')
    await expect(within(europe).getByText('Initech')).toBeVisible()
    await expect(within(europe).queryByText('Acme')).toBeNull()
  },
})

export const GroupTitleLinesUpWithItsColumn = meta.story({
  render: () => <AccountsTable />,
  play: async ({ canvas }) => {
    const title = textStartOf(canvas.getByText('América'))
    await expect(
      gapBetween(
        textStartOf(canvas.getByRole('columnheader', { name: 'Conta' })),
        title,
      ),
    ).toBeLessThanOrEqual(1)
    await expect(
      gapBetween(textStartOf(canvas.getByText('Acme')), title),
    ).toBeLessThanOrEqual(1)
  },
})

export const GroupIconLinesUpWithTheTitleColumn = meta.story({
  render: () => <AccountsTable groupIcon />,
  play: async ({ canvas }) => {
    const icon = canvas
      .getByRole('rowheader', { name: /América/ })
      .querySelector('[data-slot="data-table-group-icon"]')
    if (!icon) throw new Error('The group row has no icon.')
    await expect(
      gapBetween(startOf(icon), textStartOf(canvas.getByText('Acme'))),
    ).toBeLessThanOrEqual(1)
  },
})

export const ChevronCollapsesItsGroup = meta.story({
  render: () => <AccountsTable />,
  play: async ({ canvas, canvasElement }) => {
    await userEvent.click(
      canvas.getByRole('button', { name: 'Ocultar Europa' }),
    )
    await expect(
      await canvas.findByRole('button', { name: 'Mostrar Europa' }),
    ).toHaveAttribute('aria-expanded', 'false')
    await expect(accountNames(canvasElement)).toEqual([
      'Acme',
      'Globex',
      'Hooli',
    ])
  },
})

export const GroupCellsReceiveTheRowsOfTheirGroup = meta.story({
  render: () => <AccountsTable subtotals />,
  play: async ({ canvas }) => {
    await expect(
      canvas.getAllByTestId('subtotal').map((cell) => cell.textContent),
    ).toEqual(['200', '100', '30'])
  },
})

export const CollapsesEveryGroupFromOutside = meta.story({
  render: ({ onCollapsedChange }) => (
    <CollapseAllAccounts onCollapsedChange={onCollapsedChange} />
  ),
  play: async ({ args, canvas, canvasElement }) => {
    await userEvent.click(
      canvas.getByRole('button', { name: 'Recolher todos' }),
    )
    await expect(accountNames(canvasElement)).toEqual([])
    await expect(canvas.getAllByRole('rowheader')).toHaveLength(3)

    await userEvent.click(canvas.getByRole('button', { name: 'Expandir Ásia' }))
    await expect(args.onCollapsedChange).toHaveBeenLastCalledWith([
      'americas',
      'europe',
    ])
    await expect(accountNames(canvasElement)).toEqual(['Hooli'])
  },
})

const handlesOf = (canvasElement: HTMLElement) =>
  within(canvasElement).getAllByRole('button', {
    name: /^Arrastar para reordenar/,
  })

const pickUpFirstRow = async (canvasElement: HTMLElement) => {
  const [first] = handlesOf(canvasElement)
  if (!first) throw new Error('The table has no handle.')
  await waitFor(() => expect(first).toHaveAttribute('aria-pressed', 'false'))
  first.focus()
  await expect(first).toHaveFocus()
  await userEvent.keyboard(' ')
}

const ruleNames = (canvasElement: HTMLElement) =>
  cellTexts(tableOf(canvasElement, 'Regras de roteamento'), 1)

const liveRegionText = () =>
  [...document.querySelectorAll('[id^="dnd-kit-announcement"]')].at(-1)
    ?.textContent ?? ''

export const KeyboardMovesARow = meta.story({
  render: ({ onRowMove }) => <RulesTable onMove={onRowMove} />,
  play: async ({ args, canvasElement }) => {
    await pickUpFirstRow(canvasElement)
    await waitFor(() => expect(liveRegionText()).toContain('pega'))
    await userEvent.keyboard('{ArrowDown}')
    await userEvent.keyboard(' ')

    await waitFor(() => expect(args.onRowMove).toHaveBeenCalledOnce())
    await expect(args.onRowMove).toHaveBeenCalledWith({
      fromIndex: 0,
      overRowId: 'r2',
      rowId: 'r1',
      toIndex: 1,
    })
    const moved = [
      'Pedidos de reembolso',
      'Clientes enterprise',
      'Falhas de integração',
      'Demais solicitações',
    ]
    await waitFor(() => expect(ruleNames(canvasElement)).toEqual(moved))
    await expect(ruleNames(canvasElement)).toEqual(moved)
  },
})

export const AnnouncesAKeyboardMove = meta.story({
  render: ({ onRowMove }) => <RulesTable onMove={onRowMove} />,
  play: async ({ args, canvasElement }) => {
    await pickUpFirstRow(canvasElement)
    await waitFor(() =>
      expect(liveRegionText()).toBe('Linha r1 pega na posição 1 de 4'),
    )
    await userEvent.keyboard('{ArrowDown}')
    await userEvent.keyboard(' ')
    await waitFor(() => expect(args.onRowMove).toHaveBeenCalledOnce())
    await waitFor(() => expect(liveRegionText()).toContain('solta'))
    await expect(liveRegionText()).toBe('Linha r1 solta na posição 2')
  },
})

export const EscapeCancelsAMove = meta.story({
  render: ({ onRowMove }) => <RulesTable onMove={onRowMove} />,
  play: async ({ args, canvasElement }) => {
    await pickUpFirstRow(canvasElement)
    await userEvent.keyboard('{ArrowDown}')
    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(liveRegionText()).toContain('cancelado'))
    await expect(args.onRowMove).not.toHaveBeenCalled()
    await expect(ruleNames(canvasElement)[0]).toBe('Clientes enterprise')
  },
})

export const SortingDisablesTheHandles = meta.story({
  render: () => <RulesTable sorted />,
  play: async ({ canvasElement }) => {
    for (const handle of handlesOf(canvasElement)) {
      await expect(handle).toBeDisabled()
    }
  },
})

export const GroupingDisablesTheHandles = meta.story({
  render: () => <RulesTable grouped />,
  play: async ({ canvasElement }) => {
    for (const handle of handlesOf(canvasElement)) {
      await expect(handle).toBeDisabled()
    }
  },
})

export const SelectingRowsShowsTheSelectionActions = meta.story({
  render: () => <MembersTable />,
  play: async ({ canvas }) => {
    await expect(
      canvas.queryByRole('button', { name: 'Limpar seleção' }),
    ).toBeNull()
    await userEvent.click(
      canvas.getByRole('checkbox', { name: 'Selecionar Bruno Melo' }),
    )
    await expect(await canvas.findByText('1 selecionado')).toBeVisible()
    await userEvent.click(
      canvas.getByRole('checkbox', { name: 'Selecionar todos os membros' }),
    )
    await expect(await canvas.findByText('4 selecionados')).toBeVisible()
  },
})

export const ClearingTheSelectionUnchecksTheRows = meta.story({
  render: () => <MembersTable />,
  play: async ({ canvas }) => {
    const checkbox = canvas.getByRole('checkbox', {
      name: 'Selecionar Bruno Melo',
    })
    await userEvent.click(checkbox)
    await expect(checkbox).toBeChecked()
    await userEvent.click(
      await canvas.findByRole('button', { name: 'Limpar seleção' }),
    )
    await expect(checkbox).not.toBeChecked()
  },
})

export const SortSubmenuSortsTheRows = meta.story({
  render: ({ onSortingChange }) => (
    <MembersTable onSortingChange={onSortingChange} />
  ),
  play: async ({ args, canvasElement }) => {
    await openViewSettings(canvasElement, 'Ordenação')
    await userEvent.click(
      await screen.findByRole('menuitem', { name: 'Nome: decrescente' }),
    )
    await closeMenus()
    await expect(args.onSortingChange).toHaveBeenLastCalledWith([
      { desc: true, id: 'name' },
    ])
    await expect(cellTexts(tableOf(canvasElement, 'Membros'), 1)[0]).toBe(
      'Diego Rocha',
    )
  },
})

export const DensitySubmenuChangesTheRowHeight = meta.story({
  render: ({ onDensityChange }) => (
    <MembersTable onDensityChange={onDensityChange} />
  ),
  play: async ({ args, canvasElement }) => {
    const table = tableOf(canvasElement, 'Membros')
    const mediumHeight = rowHeightOf(table)
    await openViewSettings(canvasElement, 'Altura das linhas')
    await userEvent.click(
      await screen.findByRole('menuitemradio', { name: 'Confortável' }),
    )
    await closeMenus()
    await expect(args.onDensityChange).toHaveBeenLastCalledWith('comfortable')
    await expect(rowHeightOf(table)).toBeGreaterThan(mediumHeight)
  },
})

export const ReportsAHiddenColumn = meta.story({
  render: ({ onColumnVisibilityChange }) => (
    <MembersTable onColumnVisibilityChange={onColumnVisibilityChange} />
  ),
  play: async ({ args, canvasElement }) => {
    await openViewSettings(canvasElement, 'Colunas')
    await userEvent.click(
      await screen.findByRole('menuitemcheckbox', { name: 'Papel' }),
    )
    await closeMenus()
    await expect(args.onColumnVisibilityChange).toHaveBeenLastCalledWith({
      role: false,
    })
  },
})

export const ConditionFiltersFilterTheRows = meta.story({
  render: () => <FilteredMembersTable />,
  play: async ({ canvas, canvasElement }) => {
    const names = () => cellTexts(tableOf(canvasElement, 'Membros'), 1)
    await expect(names()).toEqual(['Ana Lima', 'Carla Dias'])
    await userEvent.click(
      canvas.getByRole('button', { name: 'Limpar filtros' }),
    )
    await canvas.findByText('Bruno Melo')
    await expect(names()).toHaveLength(4)
  },
})

const editPriceOfTheFirstProduct = async (
  canvasElement: HTMLElement,
  text: string,
) => {
  const table = within(tableOf(canvasElement, 'Estoque'))
  await userEvent.click(table.getByRole('button', { name: 'Preço: R$ 10' }))
  const input = table.getByRole('textbox', { name: 'Preço' })
  await userEvent.clear(input)
  await userEvent.type(input, text)
  return input
}

export const InvalidEditIsNotCommitted = meta.story({
  render: ({ onCellValueChange }) => (
    <InventoryTable onCellValueChange={onCellValueChange} />
  ),
  play: async ({ args, canvasElement }) => {
    const input = await editPriceOfTheFirstProduct(canvasElement, '-1')
    await expect(input).toHaveAttribute('aria-invalid', 'true')
    await expect(input).toHaveAccessibleDescription(PRICE_MESSAGE)
    await expect(input).toHaveFocus()
    await userEvent.keyboard('{Enter}')
    await expect(args.onCellValueChange).not.toHaveBeenCalled()
  },
})

export const EnterCommitsAnEdit = meta.story({
  render: ({ onCellValueChange }) => (
    <InventoryTable onCellValueChange={onCellValueChange} />
  ),
  play: async ({ args, canvas, canvasElement }) => {
    const input = await editPriceOfTheFirstProduct(canvasElement, '25')
    await expect(input).toHaveFocus()
    await userEvent.keyboard('{Enter}')
    await expect(args.onCellValueChange).toHaveBeenCalledWith({
      columnId: 'price',
      rowId: 'p1',
      value: '25',
    })
    await expect(
      await canvas.findByRole('button', { name: 'Preço: R$ 25' }),
    ).toHaveFocus()
  },
})

export const EscapeRestoresTheStoredValue = meta.story({
  render: ({ onCellValueChange }) => (
    <InventoryTable onCellValueChange={onCellValueChange} />
  ),
  play: async ({ args, canvas }) => {
    await userEvent.click(
      canvas.getByRole('button', { name: 'Editar Produto, Caneta' }),
    )
    const input = canvas.getByRole('textbox', { name: 'Produto' })
    await userEvent.type(input, ' azul')
    await expect(input).toHaveFocus()
    await userEvent.keyboard('{Escape}')
    await expect(args.onCellValueChange).not.toHaveBeenCalled()
    await expect(
      canvas.getByRole('button', { name: 'Editar Produto, Caneta' }),
    ).toBeVisible()
  },
})
