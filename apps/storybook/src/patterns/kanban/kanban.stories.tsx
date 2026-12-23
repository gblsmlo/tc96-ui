import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  KanbanBadge,
  KanbanCard,
  type KanbanCardMove,
  KanbanCardSkeleton,
  KanbanCardTitle,
  KanbanColumn,
  type KanbanColumnData,
  KanbanColumnSelector,
  KanbanColumnSettings,
  KanbanView,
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
import { Slot } from '../../test-utils/anatomy-slot'
import { metaComponent } from '../../test-utils/meta-component'
import {
  type CollectionItem,
  statusLabelOf,
} from '../collection/fixtures/default-collection'
import { initialTasks } from '../collection/fixtures/tasks'
import { KanbanCanvas } from './kanban-canvas.tsx'
import { type KanbanControls, kanbanControlArgs } from './kanban-controls.ts'
import { boardItems, LOAD_DELAY } from './kanban-data.ts'
import {
  ComposedKanban,
  DataMovedBoard,
  DealColumn,
  LoadingSampleBoard,
  TaskBoard,
} from './kanban-layouts.tsx'
import {
  kanbanColumnActionsPtBr,
  kanbanViewPtBr,
} from '../../vocabulary/pt-br/patterns/kanban.ts'

interface AnatomyCard {
  id: string
}

const anatomyColumns: KanbanColumnData<AnatomyCard>[] = [
  {
    cards: [{ id: 'card-1' }, { id: 'card-2' }],
    count: 2,
    id: 'first',
    title: 'Column',
  },
  {
    cards: [{ id: 'card-3' }],
    color: 'var(--color-blue-500)',
    count: 1,
    id: 'second',
    title: 'Column with color',
  },
  { cards: [], count: 0, id: 'third', title: 'Empty column' },
]

const ignore = () => undefined

const todoLabel = statusLabelOf('todo')

const inProgressLabel = statusLabelOf('in-progress')

const doneLabel = statusLabelOf('done')

const todoCards = boardItems.filter((item) => item.status === 'todo')

const inProgressCards = boardItems.filter(
  (item) => item.status === 'in-progress',
)

const firstCard = todoCards[0] as CollectionItem

interface KanbanStoryArgs extends KanbanControls {
  onRecordAdd: (columnId: string) => void
  onCollapsedGroupIdsChange: (groupIds: readonly string[]) => void
  onColorChange: (columnId: string, color: string) => void
  onRecordMove: (
    move: KanbanCardMove<CollectionItem>,
  ) => boolean | Promise<boolean>
  onOpen: () => void
}

const meta = {
  args: {
    ...kanbanControlArgs,
    onRecordAdd: fn(),
    onCollapsedGroupIdsChange: fn(),
    onColorChange: fn(),
    onRecordMove: fn(() => true),
    onOpen: fn(),
  },
  component: metaComponent(KanbanView),
  decorators: [KanbanCanvas],
  render: ({
    onCollapsedGroupIdsChange,
    onColorChange,
    onOpen,
    onRecordAdd,
    onRecordMove,
    ...controls
  }) => <ComposedKanban {...controls} />,
  subcomponents: {
    KanbanBadge,
    KanbanCardSkeleton,
    KanbanColumn,
    KanbanColumnSelector,
    KanbanColumnSettings,
  },
  title: 'Patterns/Kanban',
} satisfies Meta<KanbanStoryArgs>

export default meta

type Story = StoryObj<KanbanStoryArgs>

export const Default: Story = {}

export const Loading: Story = {
  args: { loading: true },
}

export const HiddenColumn: Story = {
  args: { hidden: true },
}

export const WithColumnSettings: Story = {
  args: { settingsAction: true },
}

export const CollapsedColumn: Story = {
  args: { collapsed: true },
}

export const Tasks: Story = {
  render: () => <TaskBoard />,
}

export const Anatomy: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <KanbanView<AnatomyCard>
      {...kanbanViewPtBr}
      columns={anatomyColumns}
      emptyGroupLabel="emptyGroupLabel"
      getGroupActions={(column) => ({
        ...kanbanColumnActionsPtBr(column.title),
        onRecordAdd: ignore,
        onSettingsOpen: ignore,
      })}
      getKey={(card) => card.id}
      renderRecord={() => (
        <KanbanCard>
          <div className="flex justify-center p-4">
            <KanbanCardTitle>
              <Slot name="renderRecord" />
            </KanbanCardTitle>
          </div>
        </KanbanCard>
      )}
    />
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getAllByRole('region')).toHaveLength(3)
    await expect(canvas.getAllByText('renderRecord')).not.toHaveLength(0)
    await expect(
      canvas.getByRole('button', { name: 'Adicionar item à seção Column' }),
    ).toBeVisible()
    await expect(
      canvas.getByRole('button', { name: 'Configurar seção Column' }),
    ).toBeVisible()
  },
}

export const SkeletonAnatomy: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <div className="w-80 max-w-full">
      <KanbanCardSkeleton counts={2} descriptionLines={2} fields={2} menu />
    </div>
  ),
}

const boardIn = (canvasElement: HTMLElement) => {
  const board = canvasElement.querySelector<HTMLElement>(
    '[data-slot="kanban-view"]',
  )
  if (!board) throw new Error('The story did not render the board.')
  return board
}

const firstVisible = (root: ParentNode, selector: string) =>
  [...root.querySelectorAll<HTMLElement>(selector)].find(
    (element) => element.getBoundingClientRect().width > 0,
  )

const column = (canvasElement: HTMLElement, name: string) =>
  within(within(canvasElement).getByRole('region', { name }))

const dragOverlay = () => document.querySelector('[data-dnd-overlay]')

const tabToTheFirstHandle = async (canvasElement: HTMLElement) => {
  const todo = column(canvasElement, todoLabel)
  todo
    .getByRole('button', { name: `Adicionar item à seção ${todoLabel}` })
    .focus()
  const handle = todo.getByRole('button', {
    name: `Mover card ${firstCard.title}`,
  })
  for (let step = 0; step < 3 && document.activeElement !== handle; step += 1)
    await userEvent.tab()
  await expect(handle).toHaveFocus()
}

export const LoadingKeepsCardHeight: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <LoadingSampleBoard loadingFor={LOAD_DELAY} />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const board = boardIn(canvasElement)

    await expect(board).toHaveAttribute('aria-busy', 'true')
    await expect(
      canvas.queryByText(kanbanControlArgs.emptyGroupLabel),
    ).toBeNull()
    const addButton = column(canvasElement, todoLabel).getByRole('button', {
      name: `Adicionar item à seção ${todoLabel}`,
    })
    await expect(addButton).toBeDisabled()
    const skeletonHeight = firstVisible(
      board,
      '[data-pattern="kanban-card"]',
    )?.getBoundingClientRect().height

    await column(canvasElement, todoLabel).findByText(
      firstCard.title,
      undefined,
      { timeout: LOAD_DELAY * 2 },
    )
    await expect(board).not.toHaveAttribute('aria-busy')
    await expect(addButton).toBeEnabled()
    await expect(skeletonHeight).toBeGreaterThan(0)
    await expect(
      firstVisible(
        board,
        '[data-pattern="kanban-card"]',
      )?.getBoundingClientRect().height,
    ).toBe(skeletonHeight)
  },
}

export const SkeletonFollowsAnatomy: Story = {
  tags: ['!dev', '!autodocs'],
  render: ({ onOpen }) => (
    <DealColumn loadingFor={LOAD_DELAY} onOpen={onOpen} />
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const [skeleton] = canvas.getAllByRole('status', {
      name: 'Carregando negócio',
    })

    await expect(skeleton).toHaveAttribute('aria-busy', 'true')
    await expect(skeleton).toHaveAttribute('data-fields', '3')
    await expect(skeleton).toHaveAttribute('data-counts', '3')
    await expect(skeleton).toHaveAttribute('data-description-lines', '1')
    const skeletonHeight = firstVisible(
      canvasElement,
      '[data-pattern="kanban-card"]',
    )?.getBoundingClientRect().height

    const card = await canvas.findByRole('article', undefined, {
      timeout: LOAD_DELAY * 2,
    })
    await expect(card.getBoundingClientRect().height).toBe(skeletonHeight)
  },
}

export const ColumnIsNamedByItsTitle: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <TaskBoard />,
  play: async ({ canvasElement }) => {
    const backlog = within(canvasElement).getByRole('region', {
      name: 'Backlog',
    })

    await expect(
      within(backlog).getByRole('heading', { level: 2, name: 'Backlog' }),
    ).toBeVisible()
    await expect(within(backlog).getAllByRole('article')).toHaveLength(
      initialTasks.filter((task) => task.status === 'backlog').length,
    )
  },
}

export const AddActionReportsTheColumn: Story = {
  tags: ['!dev', '!autodocs'],
  render: ({ onRecordAdd }) => <TaskBoard onRecordAdd={onRecordAdd} />,
  play: async ({ args, canvasElement }) => {
    await userEvent.click(
      column(canvasElement, 'Backlog').getByRole('button', {
        name: 'Adicionar item à seção Backlog',
      }),
    )

    await expect(args.onRecordAdd).toHaveBeenCalledOnce()
    await expect(args.onRecordAdd).toHaveBeenLastCalledWith('backlog')
  },
}

export const CollapsedColumnHidesItsCards: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <ComposedKanban {...kanbanControlArgs} collapsed />,
  play: async ({ canvasElement }) => {
    const todo = within(canvasElement).getByRole('region', { name: todoLabel })

    await expect(todo).toHaveAttribute('data-collapsed', 'true')
    await expect(within(todo).queryAllByRole('article')).toHaveLength(0)
    await expect(
      within(todo).queryByRole('button', { name: /^Adicionar item/ }),
    ).toBeNull()
    await expect(
      column(canvasElement, inProgressLabel).getAllByRole('article'),
    ).toHaveLength(inProgressCards.length)
  },
}

export const EmptyColumnShowsItsLabel: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <ComposedKanban {...kanbanControlArgs} />,
  play: async ({ canvasElement }) => {
    const done = column(canvasElement, doneLabel)

    await expect(
      done.getByText(kanbanControlArgs.emptyGroupLabel),
    ).toBeVisible()
    await expect(done.queryAllByRole('article')).toHaveLength(0)
    await expect(
      column(canvasElement, todoLabel).queryByText(
        kanbanControlArgs.emptyGroupLabel,
      ),
    ).toBeNull()
  },
}

export const TabReachesTheHandleAndTheOpenTrigger: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <ComposedKanban {...kanbanControlArgs} />,
  play: async ({ canvasElement }) => {
    const todo = column(canvasElement, todoLabel)

    await tabToTheFirstHandle(canvasElement)
    await userEvent.tab()
    await expect(
      todo.getByRole('button', { name: `Abrir ${firstCard.title}` }),
    ).toHaveFocus()
  },
}

export const HiddenColumnIsLeftOut: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <ComposedKanban {...kanbanControlArgs} hidden />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)

    await expect(canvas.getAllByRole('region')).toHaveLength(2)
    await expect(canvas.queryByRole('region', { name: doneLabel })).toBeNull()
  },
}

export const KeyboardMoveReportsTheColumns: Story = {
  tags: ['!dev', '!autodocs'],
  render: ({ onRecordMove }) => (
    <ComposedKanban {...kanbanControlArgs} onRecordMove={onRecordMove} />
  ),
  play: async ({ args, canvasElement }) => {
    await tabToTheFirstHandle(canvasElement)
    await userEvent.keyboard('[Space]')
    await waitFor(() => expect(dragOverlay()).not.toBeEmptyDOMElement())
    await userEvent.keyboard('[ArrowRight]')
    await userEvent.keyboard('[Space]')
    await waitFor(() => expect(dragOverlay()).toBeEmptyDOMElement())

    await expect(args.onRecordMove).toHaveBeenCalledOnce()
    await expect(args.onRecordMove).toHaveBeenLastCalledWith(
      expect.objectContaining({
        card: firstCard,
        sourceColumnId: 'todo',
        targetColumnId: 'in-progress',
      }),
    )
    await waitFor(() =>
      expect(
        column(canvasElement, inProgressLabel).getByText(firstCard.title),
      ).toBeVisible(),
    )
  },
}

export const RejectedMoveRollsBack: Story = {
  tags: ['!dev', '!autodocs'],
  args: { onRecordMove: fn(() => false) },
  render: ({ onRecordMove }) => (
    <ComposedKanban {...kanbanControlArgs} onRecordMove={onRecordMove} />
  ),
  play: async ({ args, canvasElement }) => {
    await tabToTheFirstHandle(canvasElement)
    await userEvent.keyboard('[Space]')
    await waitFor(() => expect(dragOverlay()).not.toBeEmptyDOMElement())
    await userEvent.keyboard('[ArrowRight]')
    await userEvent.keyboard('[Space]')
    await waitFor(() => expect(dragOverlay()).toBeEmptyDOMElement())

    await expect(args.onRecordMove).toHaveBeenCalledOnce()
    await waitFor(() =>
      expect(
        column(canvasElement, todoLabel).getByText(firstCard.title),
      ).toBeVisible(),
    )
    await expect(
      column(canvasElement, inProgressLabel).queryByText(firstCard.title),
    ).toBeNull()
  },
}

const moveTheFirstCardRight = async (canvasElement: HTMLElement) => {
  await tabToTheFirstHandle(canvasElement)
  await userEvent.keyboard('[Space]')
  await waitFor(() => expect(dragOverlay()).not.toBeEmptyDOMElement())
  await userEvent.keyboard('[ArrowRight]')
  await waitFor(() =>
    expect(
      column(canvasElement, inProgressLabel).getByText(firstCard.title),
    ).toBeInTheDocument(),
  )
  await userEvent.keyboard('[Space]')
  await waitFor(() => expect(dragOverlay()).toBeEmptyDOMElement())
}

const firstHandleIn = (canvasElement: HTMLElement, label: string) =>
  column(canvasElement, label).findByRole('button', {
    name: `Mover card ${firstCard.title}`,
  })

export const RefusedMoveKeepsTheFocusOnTheCard: Story = {
  tags: ['!dev', '!autodocs'],
  args: { onRecordMove: fn(() => false) },
  render: ({ onRecordMove }) => (
    <ComposedKanban {...kanbanControlArgs} onRecordMove={onRecordMove} />
  ),
  play: async ({ canvasElement }) => {
    await moveTheFirstCardRight(canvasElement)

    const handle = await firstHandleIn(canvasElement, todoLabel)
    await waitFor(() => expect(handle).toHaveFocus())
  },
}

const serverAnswer = () => {
  let refuse = () => {}
  const answer = new Promise<boolean>((resolve) => {
    refuse = () => resolve(false)
  })
  return { answer, refuse }
}

export const MoveRefusedByTheServerKeepsTheFocusOnTheCard: Story = {
  tags: ['!dev', '!autodocs'],
  render: ({ onRecordMove }) => (
    <ComposedKanban {...kanbanControlArgs} onRecordMove={onRecordMove} />
  ),
  play: async ({ args, canvasElement }) => {
    const { answer, refuse } = serverAnswer()
    mocked(args.onRecordMove).mockReturnValueOnce(answer)
    await moveTheFirstCardRight(canvasElement)
    const moved = await firstHandleIn(canvasElement, inProgressLabel)
    await waitFor(() => expect(moved).toHaveFocus())

    refuse()

    const handle = await firstHandleIn(canvasElement, todoLabel)
    await waitFor(() => expect(handle).toHaveFocus())
  },
}

export const CardMovedBackByTheDataKeepsTheFocus: Story = {
  tags: ['!dev', '!autodocs'],
  render: ({ onRecordMove }) => <DataMovedBoard onRecordMove={onRecordMove} />,
  play: async ({ args, canvasElement }) => {
    const { answer, refuse } = serverAnswer()
    mocked(args.onRecordMove).mockReturnValueOnce(answer)
    await moveTheFirstCardRight(canvasElement)
    const moved = await firstHandleIn(canvasElement, inProgressLabel)
    await waitFor(() => expect(moved).toHaveFocus())

    refuse()

    const handle = await firstHandleIn(canvasElement, todoLabel)
    await waitFor(() => expect(handle).toHaveFocus())
  },
}

export const MoveRefusedByTheServerLeavesAFocusThatMovedOn: Story = {
  tags: ['!dev', '!autodocs'],
  render: ({ onRecordMove }) => (
    <ComposedKanban {...kanbanControlArgs} onRecordMove={onRecordMove} />
  ),
  play: async ({ args, canvasElement }) => {
    const { answer, refuse } = serverAnswer()
    mocked(args.onRecordMove).mockReturnValueOnce(answer)
    await moveTheFirstCardRight(canvasElement)
    const moved = await firstHandleIn(canvasElement, inProgressLabel)
    await waitFor(() => expect(moved).toHaveFocus())
    const add = column(canvasElement, todoLabel).getByRole('button', {
      name: `Adicionar item à seção ${todoLabel}`,
    })
    add.focus()

    refuse()

    await firstHandleIn(canvasElement, todoLabel)
    await expect(add).toHaveFocus()
  },
}

export const MobileShowsOneColumn: Story = {
  tags: ['!dev', '!autodocs'],
  globals: { viewport: { isRotated: false, value: 'mobile2' } },
  render: () => <ComposedKanban {...kanbanControlArgs} />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)

    await expect(canvas.getAllByRole('region')).toHaveLength(1)
    await expect(canvas.getByRole('region', { name: todoLabel })).toBeVisible()
    await expect(
      canvas.getByRole('button', {
        name: `${todoLabel} · ${todoCards.length}`,
      }),
    ).toHaveAttribute('aria-pressed', 'true')
    await expect(
      canvas.queryByRole('button', { name: /^Mover card/ }),
    ).toBeNull()

    await userEvent.click(
      canvas.getByRole('button', {
        name: `${inProgressLabel} · ${inProgressCards.length}`,
      }),
    )

    await expect(
      await canvas.findByRole('region', { name: inProgressLabel }),
    ).toBeVisible()
    await expect(canvas.getAllByRole('region')).toHaveLength(1)
  },
}

const openColumnSettings = async (canvasElement: HTMLElement) => {
  await userEvent.click(
    column(canvasElement, todoLabel).getByRole('button', {
      name: `Configurar seção ${todoLabel}`,
    }),
  )
  return within(
    await screen.findByRole('dialog', {
      name: `Configurar seção ${todoLabel}`,
    }),
  )
}

const closeColumnSettings = async () => {
  await userEvent.keyboard('{Escape}')
  await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())
}

export const SettingsSwatchChangesTheColumnColor: Story = {
  tags: ['!dev', '!autodocs'],
  render: ({ onColorChange }) => (
    <ComposedKanban
      {...kanbanControlArgs}
      onColorChange={onColorChange}
      settingsAction
    />
  ),
  play: async ({ args, canvasElement }) => {
    const settings = await openColumnSettings(canvasElement)

    await expect(settings.getByRole('radio', { name: 'Cinza' })).toBeChecked()
    await userEvent.click(settings.getByRole('radio', { name: 'Vermelho' }))
    await expect(args.onColorChange).toHaveBeenCalledOnce()
    await expect(args.onColorChange).toHaveBeenLastCalledWith(
      'todo',
      'var(--color-red-500)',
    )
    await expect(
      settings.getByRole('radio', { name: 'Vermelho' }),
    ).toBeChecked()

    await closeColumnSettings()
  },
}

export const SettingsSwitchCollapsesTheColumn: Story = {
  tags: ['!dev', '!autodocs'],
  render: ({ onCollapsedGroupIdsChange }) => (
    <ComposedKanban
      {...kanbanControlArgs}
      onCollapsedGroupIdsChange={onCollapsedGroupIdsChange}
      settingsAction
    />
  ),
  play: async ({ args, canvasElement }) => {
    const settings = await openColumnSettings(canvasElement)

    await userEvent.click(
      settings.getByRole('switch', { name: 'Recolher coluna' }),
    )
    await expect(args.onCollapsedGroupIdsChange).toHaveBeenCalledOnce()
    await expect(args.onCollapsedGroupIdsChange).toHaveBeenLastCalledWith([
      'todo',
    ])
    await waitFor(() =>
      expect(
        within(canvasElement)
          .getByRole('region', { name: todoLabel })
          .closest('[data-collapsed="true"]'),
      ).not.toBeNull(),
    )

    await closeColumnSettings()
  },
}
