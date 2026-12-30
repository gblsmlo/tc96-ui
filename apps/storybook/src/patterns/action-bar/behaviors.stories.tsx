import { ActionBar } from '@tc96/patterns'
import type { ComponentType } from 'react'
import { expect, fn, screen, waitFor, within } from 'storybook/test'
import {
  ActionBarCanvas,
  actionsWithDisabledMore,
  actionsWithDisabledMove,
  actionsWithDisabledSend,
  actionsWithGroupLabels,
  actionsWithNestedSubmenu,
  positionKey,
} from './action-bar-fixtures'
import {
  type ActionBarStoryArgs,
  actionBarArgs,
  ComposedActionBar,
} from './action-bar-harness'
import preview from '../../../.storybook/preview'

const meta = preview.type<{ args: ActionBarStoryArgs }>().meta({
  args: {
    ...actionBarArgs,
    onAction: fn(),
    onClearSelection: fn(),
  },
  component: ActionBar as ComponentType<ActionBarStoryArgs>,
  decorators: [ActionBarCanvas],
  render: (args) => <ComposedActionBar {...args} />,
  tags: ['!autodocs'],
  title: 'Patterns/ActionBar/Behaviors',
})

const forgetPosition = () => {
  window.localStorage.removeItem(positionKey)
  return () => window.localStorage.removeItem(positionKey)
}

const savedPosition = () => window.localStorage.getItem(positionKey)

const openSubmenu = async (
  canvas: {
    getByRole: (role: string, options?: { name: string }) => HTMLElement
  },
  userEvent: { click: (element: Element) => Promise<void> },
) => {
  await userEvent.click(canvas.getByRole('button', { name: 'Mais opções' }))
  return screen.findByRole('menu')
}

const closeSubmenu = async (userEvent: {
  keyboard: (keys: string) => Promise<void>
}) => {
  await userEvent.keyboard('{Escape}')
  await waitFor(() => expect(screen.queryByRole('menu')).toBeNull())
}

const centerOf = (element: HTMLElement) => {
  const box = element.getBoundingClientRect()
  return { x: box.left + box.width / 2, y: box.top + box.height / 2 }
}

const dragBy = async (
  handle: HTMLElement,
  dx: number,
  dy: number,
  userEvent: {
    pointer: (
      steps: Array<{
        coords?: { clientX: number; clientY: number }
        keys?: string
        target?: Element
      }>,
    ) => Promise<void>
  },
) => {
  const start = centerOf(handle)
  await userEvent.pointer([
    {
      coords: { clientX: start.x, clientY: start.y },
      keys: '[MouseLeft>]',
      target: handle,
    },
    { coords: { clientX: start.x + dx, clientY: start.y + dy } },
    { keys: '[/MouseLeft]' },
  ])
}

export const CallsOnSelectOnClick = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Arquivar' }))
    await expect(args.onAction).toHaveBeenCalledOnce()
    await expect(args.onAction).toHaveBeenLastCalledWith(
      'archive',
      expect.objectContaining({ selectedCount: 1 }),
    )
  },
})

export const SubmenuItemCallsOnSelect = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    const menu = await openSubmenu(canvas, userEvent)
    await userEvent.click(screen.getByRole('menuitem', { name: 'Duplicar' }))
    await expect(args.onAction).toHaveBeenCalledOnce()
    await expect(args.onAction).toHaveBeenLastCalledWith(
      'duplicate',
      expect.objectContaining({ selectedCount: 1 }),
    )
    await waitFor(() => expect(screen.queryByRole('menu')).toBeNull())
    await expect(menu).not.toBeVisible()
  },
})

export const NestedSubmenuItemCallsOnSelect = meta.story({
  args: { actions: actionsWithNestedSubmenu },
  play: async ({ args, canvas, userEvent }) => {
    const trigger = canvas.getByRole('button', { name: 'Mais ações' })
    trigger.focus()
    await expect(trigger).toHaveFocus()
    await userEvent.keyboard('{Enter}')
    const more = await screen.findByRole('menu')
    await waitFor(() => expect(more).toBeVisible())
    const priority = within(more).getByRole('menuitem', { name: 'Prioridade' })
    await waitFor(() => expect(priority).toHaveFocus())
    await userEvent.keyboard('{ArrowRight}')
    const high = await screen.findByRole('menuitem', { name: 'Alta' })
    await waitFor(() => expect(high).toBeVisible())
    await userEvent.click(high)
    await expect(args.onAction).toHaveBeenCalledWith(
      'priority-high',
      expect.objectContaining({ selectedCount: 1 }),
    )
    await waitFor(() => expect(screen.queryByRole('menu')).toBeNull())
    await expect(screen.queryByRole('menu')).toBeNull()
  },
})

export const OpensTheSubmenuAboveTheBar = meta.story({
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole('button', { name: 'Mais opções' })
    const menu = await openSubmenu(canvas, userEvent)
    await waitFor(() => expect(menu).toBeVisible())
    await Promise.all(
      menu
        .getAnimations({ subtree: true })
        .map((animation) => animation.finished),
    )
    await expect(menu.getBoundingClientRect().bottom).toBeLessThanOrEqual(
      trigger.getBoundingClientRect().top,
    )
    await closeSubmenu(userEvent)
  },
})

export const LeavesTheBarClickableWhileTheSubmenuIsOpen = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    await openSubmenu(canvas, userEvent)
    const archive = canvas.getByRole('button', { name: 'Arquivar' })
    const box = archive.getBoundingClientRect()
    const hit = document.elementFromPoint(
      box.left + box.width / 2,
      box.top + box.height / 2,
    )
    await expect(archive.contains(hit)).toBe(true)
    await userEvent.click(archive)
    await expect(args.onAction).toHaveBeenCalledOnce()
    await expect(args.onAction).toHaveBeenLastCalledWith(
      'archive',
      expect.objectContaining({ selectedCount: 1 }),
    )
    await waitFor(() => expect(screen.queryByRole('menu')).toBeNull())
    await expect(screen.queryByRole('menu')).toBeNull()
  },
})

export const SubmenuNamesAndSeparatesItsGroups = meta.story({
  args: { actions: actionsWithGroupLabels },
  play: async ({ canvas, userEvent }) => {
    await openSubmenu(canvas, userEvent)
    await expect(screen.getByRole('group', { name: 'Organizar' })).toBeVisible()
    await expect(screen.getByRole('group', { name: 'Remover' })).toBeVisible()
    await expect(
      within(screen.getByRole('menu')).getAllByRole('separator'),
    ).toHaveLength(1)
    await closeSubmenu(userEvent)
  },
})

export const ClearsTheSelectionOnClick = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole('button', { name: 'Limpar seleção' }),
    )
    await expect(args.onClearSelection).toHaveBeenCalledOnce()
    await expect(args.onAction).not.toHaveBeenCalled()
  },
})

export const DisabledActionIsSkippedByTab = meta.story({
  args: { actions: actionsWithDisabledSend },
  play: async ({ canvas, userEvent }) => {
    await userEvent.tab()
    await expect(canvas.getByRole('button', { name: 'Arquivar' })).toHaveFocus()
  },
})

export const DisabledSubmenuTriggerIsSkippedByTab = meta.story({
  args: { actions: actionsWithDisabledMore },
  play: async ({ canvas, userEvent }) => {
    await userEvent.tab()
    await expect(canvas.getByRole('button', { name: 'Enviar' })).toHaveFocus()
    await userEvent.tab()
    await expect(canvas.getByRole('button', { name: 'Arquivar' })).toHaveFocus()
    await userEvent.tab()
    await expect(
      canvas.getByRole('button', { name: 'Limpar seleção' }),
    ).toHaveFocus()
  },
})

export const DisabledSubmenuItemIgnoresEnter = meta.story({
  args: { actions: actionsWithDisabledMove },
  play: async ({ args, canvas, userEvent }) => {
    await openSubmenu(canvas, userEvent)
    const move = screen.getByRole('menuitem', { name: 'Mover para…' })
    await expect(move).toHaveAttribute('aria-disabled', 'true')
    move.focus()
    await userEvent.keyboard('{Enter}')
    await expect(args.onAction).not.toHaveBeenCalled()
    await expect(screen.getByRole('menu')).toBeVisible()
    await closeSubmenu(userEvent)
  },
})

export const CallsOnSelectWithEmptyRows = meta.story({
  args: { selectedCount: 3, selectedRows: [] },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Arquivar' }))
    await expect(args.onAction).toHaveBeenCalledOnce()
    await expect(args.onAction).toHaveBeenLastCalledWith('archive', {
      selectedCount: 3,
      selectedRows: [],
    })
  },
})

export const MovesTheBarWhenMovableWithoutAStorageKey = meta.story({
  args: { movable: true },
  beforeEach: forgetPosition,
  play: async ({ canvas, userEvent }) => {
    const toolbar = canvas.getByRole('toolbar')
    const handle = canvas.getByRole('button', { name: 'Mover barra de ações' })
    const before = toolbar.getBoundingClientRect()
    await dragBy(handle, -30, -20, userEvent)
    await waitFor(() =>
      expect(toolbar.getBoundingClientRect().left).toBe(before.left - 30),
    )
    await expect(toolbar.getBoundingClientRect().top).toBe(before.top - 20)
    await expect(savedPosition()).toBeNull()
  },
})

export const MovesTheBarOnDrag = meta.story({
  args: { movable: true, storageKey: positionKey },
  beforeEach: forgetPosition,
  play: async ({ canvas, userEvent }) => {
    const toolbar = canvas.getByRole('toolbar')
    const handle = canvas.getByRole('button', { name: 'Mover barra de ações' })
    const before = toolbar.getBoundingClientRect()
    await dragBy(handle, -30, -20, userEvent)
    await waitFor(() =>
      expect(toolbar.getBoundingClientRect().left).toBe(before.left - 30),
    )
    await expect(toolbar.getBoundingClientRect().top).toBe(before.top - 20)
    await expect(savedPosition()).toBe('{"x":-30,"y":-20}')
  },
})

export const MovesTheBarWithArrowKeys = meta.story({
  args: { movable: true, storageKey: positionKey },
  beforeEach: forgetPosition,
  play: async ({ canvas, userEvent }) => {
    const toolbar = canvas.getByRole('toolbar')
    const handle = canvas.getByRole('button', { name: 'Mover barra de ações' })
    const before = toolbar.getBoundingClientRect()
    handle.focus()
    await expect(handle).toHaveFocus()
    await userEvent.keyboard('{ArrowUp}{ArrowUp}{Shift>}{ArrowLeft}{/Shift}')
    await expect(toolbar.getBoundingClientRect().top).toBe(before.top - 16)
    await expect(toolbar.getBoundingClientRect().left).toBe(before.left - 40)
    await expect(savedPosition()).toBe('{"x":-40,"y":-16}')
  },
})

export const ResetsTheBarOnHome = meta.story({
  args: { movable: true, storageKey: positionKey },
  beforeEach: forgetPosition,
  play: async ({ canvas, userEvent }) => {
    const toolbar = canvas.getByRole('toolbar')
    const handle = canvas.getByRole('button', { name: 'Mover barra de ações' })
    const before = toolbar.getBoundingClientRect()
    handle.focus()
    await userEvent.keyboard('{ArrowUp}{ArrowUp}')
    await expect(toolbar.getBoundingClientRect().top).toBe(before.top - 16)
    await userEvent.keyboard('{Home}')
    await expect(toolbar.getBoundingClientRect().left).toBe(before.left)
    await expect(toolbar.getBoundingClientRect().top).toBe(before.top)
    await expect(savedPosition()).toBeNull()
  },
})

export const ResetsTheBarOnDoubleClick = meta.story({
  args: { movable: true, storageKey: positionKey },
  beforeEach: () => {
    window.localStorage.setItem(positionKey, '{"x":-24,"y":-12}')
    return () => window.localStorage.removeItem(positionKey)
  },
  play: async ({ canvas, userEvent }) => {
    const toolbar = canvas.getByRole('toolbar')
    await waitFor(() => expect(toolbar.style.translate).toBe('-24px -12px'))
    await userEvent.dblClick(
      canvas.getByRole('button', { name: 'Mover barra de ações' }),
    )
    await expect(toolbar.style.translate).toBe('')
    await expect(savedPosition()).toBeNull()
  },
})

export const KeepsTheBarInsideTheScreen = meta.story({
  args: { movable: true, storageKey: positionKey },
  beforeEach: forgetPosition,
  play: async ({ canvas, userEvent }) => {
    const toolbar = canvas.getByRole('toolbar')
    await dragBy(
      canvas.getByRole('button', { name: 'Mover barra de ações' }),
      -5000,
      -5000,
      userEvent,
    )
    await waitFor(() => expect(toolbar.getBoundingClientRect().left).toBe(0))
    await expect(toolbar.getBoundingClientRect().top).toBe(0)
    await dragBy(
      canvas.getByRole('button', { name: 'Mover barra de ações' }),
      10000,
      10000,
      userEvent,
    )
    await waitFor(() =>
      expect(toolbar.getBoundingClientRect().right).toBe(window.innerWidth),
    )
    await expect(toolbar.getBoundingClientRect().bottom).toBe(
      window.innerHeight,
    )
  },
})
