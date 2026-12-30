import { KanbanView } from '@tc96/patterns'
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
import { initialDeals } from '../collection/fixtures/deals'
import {
  type CollectionItem,
  statusLabelOf,
} from '../collection/fixtures/default-collection'
import { boardItems } from './kanban-data.ts'
import { KanbanCanvas } from './kanban-fixtures.tsx'
import {
  ComposedKanban,
  type ComposedKanbanProps,
  DataMovedKanban,
  DealColumn,
  kanbanArgs,
} from './kanban-harness.tsx'

type BehaviorsArgs = ComposedKanbanProps &
  Required<
    Pick<
      ComposedKanbanProps,
      | 'onCollapsedGroupIdsChange'
      | 'onColorChange'
      | 'onOpen'
      | 'onRecordAdd'
      | 'onRecordMove'
    >
  >

const meta = preview.type<{ args: BehaviorsArgs }>().meta({
  args: {
    ...kanbanArgs,
    onCollapsedGroupIdsChange: fn(),
    onColorChange: fn(),
    onOpen: fn(),
    onRecordAdd: fn(),
    onRecordMove: fn(() => true),
  },
  component: metaComponent<BehaviorsArgs>(KanbanView),
  decorators: [KanbanCanvas],
  render: (args) => <ComposedKanban {...args} />,
  tags: ['!autodocs'],
  title: 'Patterns/Kanban/Behaviors',
})

const todoLabel = statusLabelOf('todo')

const inProgressLabel = statusLabelOf('in-progress')

const todoCards = boardItems.filter((item) => item.status === 'todo')

const inProgressCards = boardItems.filter(
  (item) => item.status === 'in-progress',
)

const firstCard = todoCards[0] as CollectionItem

const column = (canvasElement: HTMLElement, name: string) =>
  within(within(canvasElement).getByRole('region', { name }))

const addButtonIn = (canvasElement: HTMLElement) =>
  column(canvasElement, todoLabel).getByRole('button', {
    name: `Adicionar item à seção ${todoLabel}`,
  })

const handleIn = (canvasElement: HTMLElement, label: string) =>
  column(canvasElement, label).findByRole('button', {
    name: `Mover card ${firstCard.title}`,
  })

const dragOverlay = () => document.querySelector('[data-dnd-overlay]')

const tabToTheFirstHandle = async (canvasElement: HTMLElement) => {
  addButtonIn(canvasElement).focus()
  const handle = await handleIn(canvasElement, todoLabel)
  for (let step = 0; step < 3 && document.activeElement !== handle; step += 1)
    await userEvent.tab()
  await expect(handle).toHaveFocus()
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

const serverAnswer = () => {
  let refuse = () => {}
  const answer = new Promise<boolean>((resolve) => {
    refuse = () => resolve(false)
  })
  return { answer, refuse }
}

export const AddActionReportsTheColumn = meta.story({
  play: async ({ args, canvasElement }) => {
    await userEvent.click(addButtonIn(canvasElement))

    await expect(args.onRecordAdd).toHaveBeenCalledOnce()
    await expect(args.onRecordAdd).toHaveBeenLastCalledWith('todo')
  },
})

export const TabGoesFromTheHandleToTheOpenTrigger = meta.story({
  play: async ({ canvasElement }) => {
    await tabToTheFirstHandle(canvasElement)
    await userEvent.tab()

    await expect(
      column(canvasElement, todoLabel).getByRole('button', {
        name: `Abrir ${firstCard.title}`,
      }),
    ).toHaveFocus()
  },
})

export const KeyboardMovesACardToTheNextColumn = meta.story({
  play: async ({ args, canvasElement }) => {
    await moveTheFirstCardRight(canvasElement)

    await expect(args.onRecordMove).toHaveBeenCalledOnce()
    await expect(args.onRecordMove).toHaveBeenLastCalledWith(
      expect.objectContaining({
        card: firstCard,
        sourceColumnId: 'todo',
        targetColumnId: 'in-progress',
      }),
    )
    await expect(await handleIn(canvasElement, inProgressLabel)).toBeVisible()
    await expect(
      column(canvasElement, todoLabel).queryByText(firstCard.title),
    ).toBeNull()
  },
})

export const RefusedMoveReturnsTheCardWithTheFocus = meta.story({
  args: { onRecordMove: fn(() => false) },
  play: async ({ args, canvasElement }) => {
    await moveTheFirstCardRight(canvasElement)

    await expect(args.onRecordMove).toHaveBeenCalledOnce()
    const handle = await handleIn(canvasElement, todoLabel)
    await waitFor(() => expect(handle).toHaveFocus())
    await expect(
      column(canvasElement, inProgressLabel).queryByText(firstCard.title),
    ).toBeNull()
  },
})

export const MoveRefusedByTheServerKeepsTheFocusOnTheCard = meta.story({
  play: async ({ args, canvasElement }) => {
    const { answer, refuse } = serverAnswer()
    mocked(args.onRecordMove).mockReturnValueOnce(answer)
    await moveTheFirstCardRight(canvasElement)
    const moved = await handleIn(canvasElement, inProgressLabel)
    await waitFor(() => expect(moved).toHaveFocus())

    refuse()

    const handle = await handleIn(canvasElement, todoLabel)
    await waitFor(() => expect(handle).toHaveFocus())
    await expect(handle).toHaveFocus()
  },
})

export const CardMovedBackByTheDataKeepsTheFocus = meta.story({
  render: ({ onRecordMove }) => <DataMovedKanban onRecordMove={onRecordMove} />,
  play: async ({ args, canvasElement }) => {
    const { answer, refuse } = serverAnswer()
    mocked(args.onRecordMove).mockReturnValueOnce(answer)
    await moveTheFirstCardRight(canvasElement)
    const moved = await handleIn(canvasElement, inProgressLabel)
    await waitFor(() => expect(moved).toHaveFocus())

    refuse()

    const handle = await handleIn(canvasElement, todoLabel)
    await waitFor(() => expect(handle).toHaveFocus())
    await expect(handle).toHaveFocus()
  },
})

export const MoveRefusedByTheServerLeavesAFocusThatMovedOn = meta.story({
  play: async ({ args, canvasElement }) => {
    const { answer, refuse } = serverAnswer()
    mocked(args.onRecordMove).mockReturnValueOnce(answer)
    await moveTheFirstCardRight(canvasElement)
    const moved = await handleIn(canvasElement, inProgressLabel)
    await waitFor(() => expect(moved).toHaveFocus())
    const add = addButtonIn(canvasElement)
    add.focus()

    refuse()

    await handleIn(canvasElement, todoLabel)
    await expect(add).toHaveFocus()
  },
})

export const SelectorShowsAnotherColumnOnMobile = meta.story({
  globals: { viewport: { isRotated: false, value: 'mobile2' } },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('region')).toHaveAccessibleName(todoLabel)

    await userEvent.click(
      canvas.getByRole('button', {
        name: `${inProgressLabel} · ${inProgressCards.length}`,
      }),
    )

    await waitFor(() =>
      expect(canvas.getByRole('region')).toHaveAccessibleName(inProgressLabel),
    )
    await expect(canvas.getByRole('region')).toHaveAccessibleName(
      inProgressLabel,
    )
  },
})

const openColumnSettings = async (canvasElement: HTMLElement) => {
  const name = `Configurar seção ${todoLabel}`
  await userEvent.click(
    column(canvasElement, todoLabel).getByRole('button', { name }),
  )
  return within(await screen.findByRole('dialog', { name }))
}

const closeColumnSettings = async () => {
  await userEvent.keyboard('{Escape}')
  await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())
}

export const SettingsSwatchChangesTheColumnColor = meta.story({
  args: { settingsAction: true },
  play: async ({ args, canvasElement }) => {
    const settings = await openColumnSettings(canvasElement)
    const red = settings.getByRole('radio', { name: 'Vermelho' })

    await expect(settings.getByRole('radio', { name: 'Cinza' })).toBeChecked()
    await userEvent.click(red)
    await expect(args.onColorChange).toHaveBeenCalledOnce()
    await expect(args.onColorChange).toHaveBeenLastCalledWith(
      'todo',
      'var(--color-red-500)',
    )
    await expect(red).toBeChecked()

    await closeColumnSettings()
  },
})

export const SettingsSwitchCollapsesTheColumn = meta.story({
  args: { settingsAction: true },
  play: async ({ args, canvasElement }) => {
    const settings = await openColumnSettings(canvasElement)

    await userEvent.click(
      settings.getByRole('switch', { name: 'Recolher coluna' }),
    )
    await expect(args.onCollapsedGroupIdsChange).toHaveBeenCalledOnce()
    await expect(args.onCollapsedGroupIdsChange).toHaveBeenLastCalledWith([
      'todo',
    ])

    await closeColumnSettings()
    await expect(
      column(canvasElement, todoLabel).queryAllByRole('article'),
    ).toHaveLength(0)
  },
})

export const CardOpensByClickAndEnter = meta.story({
  play: async ({ args, canvasElement }) => {
    const trigger = column(canvasElement, todoLabel).getByRole('button', {
      name: `Abrir ${firstCard.title}`,
    })

    await userEvent.click(trigger)
    await expect(args.onOpen).toHaveBeenCalledOnce()

    await expect(trigger).toHaveFocus()
    await userEvent.keyboard('{Enter}')
    await expect(args.onOpen).toHaveBeenCalledTimes(2)
  },
})

const dealName = `Abrir negócio ${initialDeals[0]?.company}`

export const CardFieldKeepsItsClick = meta.story({
  render: ({ onOpen }) => <DealColumn onOpen={onOpen} />,
  play: async ({ args, canvas }) => {
    const stage = canvas.getByRole('combobox', { name: /^Etapa/ })

    await userEvent.click(stage)
    await userEvent.click(await screen.findByRole('option', { name: 'Ganho' }))
    await waitFor(() => expect(screen.queryByRole('listbox')).toBeNull())
    await expect(stage).toHaveTextContent('Ganho')
    await expect(args.onOpen).not.toHaveBeenCalled()

    await userEvent.click(canvas.getByRole('button', { name: dealName }))
    await expect(args.onOpen).toHaveBeenCalledOnce()
  },
})

export const CardMenusKeepTheirClick = meta.story({
  render: ({ onOpen }) => <DealColumn onOpen={onOpen} />,
  play: async ({ args, canvas }) => {
    for (const [trigger, item] of [
      ['Mais ações do negócio', 'Editar negócio'],
      ['Notas: 1', 'Criar nota'],
    ]) {
      await userEvent.click(canvas.getByRole('button', { name: trigger }))
      const option = await screen.findByRole('menuitem', { name: item })
      await waitFor(() => expect(option).toBeVisible())
      await userEvent.keyboard('{Escape}')
      await waitFor(() => expect(screen.queryByRole('menu')).toBeNull())
    }
    await expect(args.onOpen).not.toHaveBeenCalled()

    await userEvent.click(canvas.getByRole('button', { name: dealName }))
    await expect(args.onOpen).toHaveBeenCalledOnce()
  },
})
