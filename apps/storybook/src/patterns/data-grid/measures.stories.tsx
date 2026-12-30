import { DataGrid, type DataGridRowMove } from '@tc96/patterns'
import { expect, fn, waitFor, within } from 'storybook/test'
import preview from '../../../.storybook/preview'
import {
  centerXOf,
  gapBetween,
  heightOf,
  startOf,
  textStartOf,
} from '../../test-utils/edges'
import { metaComponent } from '../../test-utils/meta-component'
import { tasksPath } from '../collection/collection-harness/mocked-tasks.ts'
import { initialTasks } from '../collection/fixtures/tasks'
import { LOAD_DELAY, loadingStory } from '../../mocks/mocked-records.ts'
import { DataGridCanvas } from './data-grid-fixtures.tsx'
import {
  AccountsGrid,
  ComposedDataGrid,
  dataGridArgs,
  LedgerGrid,
  LoadingTasksGrid,
  QueueGrid,
  RulesGrid,
} from './data-grid-harness.tsx'

interface MeasuresArgs {
  onEndReached: () => void
  onRowMove: (move: DataGridRowMove) => void
}

const meta = preview.type<{ args: MeasuresArgs }>().meta({
  args: { onEndReached: fn(), onRowMove: fn() },
  component: metaComponent<MeasuresArgs>(DataGrid),
  decorators: [DataGridCanvas],
  tags: ['!autodocs', '!dev', '!manifest'],
  title: 'Patterns/DataGrid/Measures',
})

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

export const LoadingKeepsTheRowHeight = meta.story({
  ...loadingStory(tasksPath, initialTasks),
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
})

export const HeaderLinesUpWithExpandableTitles = meta.story({
  render: () => <QueueGrid />,
  play: async ({ canvasElement }) => {
    const grid = within(canvasElement).getByRole('treegrid', {
      name: 'Fila de tarefas',
    })
    const [header] = within(grid).getAllByRole('columnheader')
    if (!header) throw new Error('The grid did not render its header.')
    const title = within(grid).getByText('Atualizar o painel de renovações')
    await expect(
      gapBetween(textStartOf(header), textStartOf(title)),
    ).toBeLessThanOrEqual(1)
  },
})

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

export const SubtotalsSitUnderTheirColumns = meta.story({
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
  },
})

export const GroupAndHeaderLineUpWithTheTitleColumn = meta.story({
  render: () => <ComposedDataGrid {...dataGridArgs} grouped />,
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
  },
})

export const FewRowsReachTheEndRightAway = meta.story({
  render: ({ onEndReached }) => (
    <LedgerGrid initialCount={3} onEndReached={onEndReached} />
  ),
  play: async ({ args }) => {
    await waitFor(() => expect(args.onEndReached).toHaveBeenCalledOnce())
    await expect(args.onEndReached).toHaveBeenCalledOnce()
  },
})

export const VirtualizedRowsCannotBeDragged = meta.story({
  render: ({ onRowMove }) => <RulesGrid onRowMove={onRowMove} virtualize />,
  play: async ({ canvas }) => {
    const handles = await canvas.findAllByRole('button', {
      name: /^Arrastar para reordenar/,
    })
    for (const handle of handles) await expect(handle).toBeDisabled()
  },
})
