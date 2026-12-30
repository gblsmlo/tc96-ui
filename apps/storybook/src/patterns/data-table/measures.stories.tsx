import { DataTable } from '@tc96/patterns'
import { expect, fn, waitFor, within } from 'storybook/test'
import preview from '../../../.storybook/preview'
import { gapBetween, startOf, textStartOf } from '../../test-utils/edges'
import { metaComponent } from '../../test-utils/meta-component'
import { tasksPath } from '../collection/collection-harness/mocked-tasks.ts'
import { initialTasks } from '../collection/fixtures/tasks'
import { LOAD_DELAY, loadingStory } from '../../mocks/mocked-records.ts'
import { DataTableCanvas, TASK_PAGE_SIZE } from './data-table-fixtures'
import {
  AccountsTable,
  ComposedDataTable,
  dataTableArgs,
  type DataTableStoryArgs,
  InvoicesTable,
  LedgerTable,
  LoadingTasksTable,
  QueueTable,
} from './data-table-harness'

interface MeasuresArgs extends DataTableStoryArgs {
  onEndReached: () => void
}

const meta = preview.type<{ args: MeasuresArgs }>().meta({
  args: { ...dataTableArgs, onEndReached: fn() },
  component: metaComponent<MeasuresArgs>(DataTable),
  decorators: [DataTableCanvas],
  render: ({ onEndReached: _onEndReached, ...args }) => (
    <ComposedDataTable {...args} />
  ),
  tags: ['!autodocs', '!dev', '!manifest'],
  title: 'Patterns/DataTable/Measures',
})

const MEDIUM_ROW_HEIGHT = 44

const bodyRowsOf = (canvasElement: HTMLElement) =>
  within(canvasElement)
    .getByRole('table', { name: 'Tarefas do lançamento' })
    .querySelectorAll<HTMLElement>('tbody tr')

const rowHeightOf = (canvasElement: HTMLElement) =>
  bodyRowsOf(canvasElement)[0]?.getBoundingClientRect().height ?? 0

const firstTask = () => {
  const [first] = initialTasks
  if (!first) throw new Error('The fixture has no task.')
  return first
}

const contentEndOf = (cell: HTMLElement) => {
  const range = document.createRange()
  range.selectNodeContents(cell)
  return range.getBoundingClientRect().right
}

const innerEndOf = (cell: HTMLElement) =>
  cell.getBoundingClientRect().right -
  Number.parseFloat(getComputedStyle(cell).paddingInlineEnd)

export const LoadingKeepsTheRowHeight = meta.story({
  ...loadingStory(tasksPath, initialTasks),
  render: () => <LoadingTasksTable />,
  play: async ({ canvas, canvasElement }) => {
    await expect(canvas.getAllByRole('status')).toHaveLength(TASK_PAGE_SIZE)
    const skeletonRowHeight = rowHeightOf(canvasElement)

    await canvas.findByRole(
      'checkbox',
      { name: `Selecionar ${firstTask().title}` },
      { timeout: LOAD_DELAY * 2 },
    )
    await expect(rowHeightOf(canvasElement)).toBe(skeletonRowHeight)
  },
})

export const RowsTakeTheMediumHeightByDefault = meta.story({
  play: async ({ canvasElement }) => {
    for (const row of bodyRowsOf(canvasElement)) {
      await expect(row.getBoundingClientRect().height).toBe(MEDIUM_ROW_HEIGHT)
    }
  },
})

export const DescriptionGrowsTheRow = meta.story({
  args: { description: true },
  play: async ({ canvas, canvasElement }) => {
    await expect(
      canvas.getByText(firstTask().description, { exact: false }),
    ).toBeVisible()
    await expect(rowHeightOf(canvasElement)).toBeGreaterThan(MEDIUM_ROW_HEIGHT)
  },
})

export const EndColumnAlignsHeaderAndBody = meta.story({
  render: () => <InvoicesTable />,
  play: async ({ canvas }) => {
    const header = canvas.getByRole('columnheader', { name: 'Valor' })
    const [amount] = canvas.getAllByTestId('amount')
    const cell = amount?.closest('td')
    if (!(amount && cell)) throw new Error('The amount cell is missing.')

    const title = within(header).getByRole('button', { name: 'Valor' })
    await expect(contentEndOf(title)).toBeCloseTo(innerEndOf(header), 0)
    await expect(contentEndOf(amount)).toBeCloseTo(innerEndOf(cell), 0)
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

export const FewRowsReachTheEndRightAway = meta.story({
  render: ({ onEndReached }) => (
    <LedgerTable initialCount={3} onEndReached={onEndReached} />
  ),
  play: async ({ args }) => {
    await waitFor(() => expect(args.onEndReached).toHaveBeenCalledOnce())
    await expect(args.onEndReached).toHaveBeenCalledOnce()
  },
})
