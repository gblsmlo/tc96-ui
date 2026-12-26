import { ContextMenu } from '@tc96/primitives/context-menu'
import { expect, fireEvent, fn, screen, waitFor, within } from 'storybook/test'
import preview from '../../../.storybook/preview'
import {
  ComposedContextMenu,
  type ContextMenuActionArgs,
  contextMenuTriggerText,
  rightClickAt,
} from './context-menu-fixtures.tsx'

type Canvas = Pick<ReturnType<typeof within>, 'getByText'>

type UserEvent = {
  click: (element: Element) => Promise<void>
  keyboard: (text: string) => Promise<void>
  pointer: (input: { keys: string; target: Element }) => Promise<void>
}

const areaIn = (canvas: Canvas) => canvas.getByText(contextMenuTriggerText)

const openContextMenu = async (canvas: Canvas, userEvent: UserEvent) => {
  await userEvent.pointer({ keys: '[MouseRight]', target: areaIn(canvas) })
  const menu = await screen.findByRole('menu')
  await waitFor(
    () => expect(menu.contains(document.activeElement)).toBe(true),
    { timeout: 5000 },
  )
  return menu
}

const closeMenus = async (userEvent: UserEvent) => {
  const open = screen.queryAllByRole('menu').length
  for (let index = 0; index < open; index++)
    await userEvent.keyboard('{Escape}')
  await waitFor(() => expect(screen.queryByRole('menu')).toBeNull())
}

const openSubmenu = async (canvas: Canvas, userEvent: UserEvent) => {
  const menu = await openContextMenu(canvas, userEvent)
  const share = within(menu).getByRole('menuitem', { name: 'Share' })
  await userEvent.keyboard('{ArrowDown}{ArrowDown}{ArrowDown}{ArrowDown}')
  await waitFor(() => expect(share).toHaveFocus(), { timeout: 5000 })
  await userEvent.keyboard('{ArrowRight}')
  await waitFor(() => expect(screen.getAllByRole('menu')).toHaveLength(2), {
    timeout: 5000,
  })
  return share
}

const textStart = (item: HTMLElement) => {
  const text = document
    .createTreeWalker(item, NodeFilter.SHOW_TEXT)
    .nextNode() as Text
  const range = document.createRange()
  range.selectNodeContents(text)
  return range.getBoundingClientRect().left
}

const labelAndIndicatorOf = (item: HTMLElement) => ({
  indicator: item
    .querySelector(':scope > span:last-child')
    ?.getBoundingClientRect() as DOMRect,
  label: item
    .querySelector(':scope > span:first-child')
    ?.getBoundingClientRect() as DOMRect,
})

const touch = (type: string, target: HTMLElement, x: number, y: number) => {
  const point = new Touch({ clientX: x, clientY: y, identifier: 1, target })
  const touches = type === 'touchend' ? [] : [point]
  target.dispatchEvent(
    new TouchEvent(type, {
      bubbles: true,
      cancelable: true,
      changedTouches: [point],
      targetTouches: touches,
      touches,
    }),
  )
}

const meta = preview.type<{ args: ContextMenuActionArgs }>().meta({
  title: 'Primitives/ContextMenu/Behaviors',
  component: ContextMenu,
  tags: ['!autodocs'],
  args: {
    onAction: fn(),
    onCheckedChange: fn(),
    onOpenChange: fn(),
    onValueChange: fn(),
  },
  argTypes: { onOpenChange: { control: false } },
  render: (args) => <ComposedContextMenu {...args} />,
})

export const OpensOnRightClickInPlaceOfTheBrowserMenu = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    const area = areaIn(canvas)
    await expect(area).not.toHaveAttribute('data-popup-open')
    const event = rightClickAt(area)
    await expect(event.defaultPrevented).toBe(true)
    const menu = await screen.findByRole('menu')
    await waitFor(() => expect(menu).toBeVisible())
    await expect(within(menu).getAllByRole('menuitem')).toHaveLength(4)
    await expect(args.onOpenChange).toHaveBeenCalledWith(
      true,
      expect.anything(),
    )
    await expect(area).toHaveAttribute('data-popup-open')
    await closeMenus(userEvent)
  },
})

export const OpensBelowThePointer = meta.story({
  play: async ({ canvas, userEvent }) => {
    const area = areaIn(canvas)
    const { left, top, width } = area.getBoundingClientRect()
    const x = Math.round(left + width / 2)
    const y = Math.round(top + 24)
    rightClickAt(area, x, y)
    const menu = await screen.findByRole('menu')
    await waitFor(() => {
      const popup = menu.getBoundingClientRect()
      expect(Math.abs(popup.left + popup.width / 2 - x)).toBeLessThan(2)
      expect(Math.abs(popup.top - (y + 4))).toBeLessThan(2)
    })
    await closeMenus(userEvent)
  },
})

export const OpensOnLongPress = meta.story({
  play: async ({ canvas, userEvent }) => {
    const area = areaIn(canvas)
    const { height, left, top, width } = area.getBoundingClientRect()
    const x = left + width / 2
    const y = top + height / 2
    touch('touchstart', area, x, y)
    const menu = await screen.findByRole('menu', undefined, { timeout: 3000 })
    await waitFor(() => expect(menu).toBeVisible())
    touch('touchend', area, x, y)
    await expect(menu).toBeVisible()
    await closeMenus(userEvent)
  },
})

export const LeavesTheBrowserMenuWhenDisabled = meta.story({
  args: { disabled: true },
  play: async ({ canvas, userEvent }) => {
    const area = areaIn(canvas)
    await userEvent.pointer({ keys: '[MouseRight]', target: area })
    await expect(screen.queryByRole('menu')).toBeNull()
    await expect(rightClickAt(area).defaultPrevented).toBe(false)
  },
})

export const ClosesOnEscape = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    await openContextMenu(canvas, userEvent)
    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(screen.queryByRole('menu')).toBeNull())
    await expect(args.onOpenChange).toHaveBeenLastCalledWith(
      false,
      expect.anything(),
    )
  },
})

export const ArrowKeysMoveBetweenItems = meta.story({
  play: async ({ canvas, userEvent }) => {
    const menu = await openContextMenu(canvas, userEvent)
    const edit = within(menu).getByRole('menuitem', { name: 'Edit' })
    await userEvent.keyboard('{ArrowDown}')
    await waitFor(() => expect(edit).toHaveFocus())
    await userEvent.keyboard('{ArrowDown}')
    await waitFor(() =>
      expect(
        within(menu).getByRole('menuitem', { name: 'Duplicate' }),
      ).toHaveFocus(),
    )
    await userEvent.keyboard('{ArrowUp}')
    await waitFor(() => expect(edit).toHaveFocus())
    await expect(edit).toHaveFocus()
    await closeMenus(userEvent)
  },
})

export const JumpsToTheItemThatStartsWithTheTypedLetter = meta.story({
  play: async ({ canvas, userEvent }) => {
    const menu = await openContextMenu(canvas, userEvent)
    await userEvent.keyboard('{ArrowDown}')
    await waitFor(() =>
      expect(
        within(menu).getByRole('menuitem', { name: 'Edit' }),
      ).toHaveFocus(),
    )
    await userEvent.keyboard('a')
    const archive = within(menu).getByRole('menuitem', { name: 'Archive' })
    await waitFor(() => expect(archive).toHaveFocus())
    await expect(archive).toHaveFocus()
    await closeMenus(userEvent)
  },
})

export const RunsTheFocusedItemOnEnter = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    await openContextMenu(canvas, userEvent)
    await userEvent.keyboard('{ArrowDown}')
    await waitFor(() =>
      expect(screen.getByRole('menuitem', { name: 'Edit' })).toHaveFocus(),
    )
    await userEvent.keyboard('{Enter}')
    await waitFor(() => expect(screen.queryByRole('menu')).toBeNull())
    await expect(args.onAction).toHaveBeenCalledWith('edit')
  },
})

export const ClosesAfterASelection = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    const menu = await openContextMenu(canvas, userEvent)
    await userEvent.click(
      within(menu).getByRole('menuitem', { name: 'Duplicate' }),
    )
    await expect(args.onAction).toHaveBeenCalledWith('duplicate')
    await waitFor(() => expect(screen.queryByRole('menu')).toBeNull())
    await expect(screen.queryByRole('menu')).toBeNull()
  },
})

export const RunsADestructiveAction = meta.story({
  render: (args) => <ComposedContextMenu {...args} destructiveItem />,
  play: async ({ args, canvas, userEvent }) => {
    const menu = await openContextMenu(canvas, userEvent)
    await userEvent.click(
      within(menu).getByRole('menuitem', { name: 'Delete' }),
    )
    await waitFor(() => expect(screen.queryByRole('menu')).toBeNull())
    await expect(args.onAction).toHaveBeenCalledWith('delete')
  },
})

export const StaysOpenWhenItemsDoNotCloseIt = meta.story({
  render: (args) => <ComposedContextMenu {...args} closeOnClick={false} />,
  play: async ({ args, canvas, userEvent }) => {
    const menu = await openContextMenu(canvas, userEvent)
    const edit = within(menu).getByRole('menuitem', { name: 'Edit' })
    await userEvent.click(edit)
    await userEvent.click(edit)
    await expect(args.onAction).toHaveBeenCalledTimes(2)
    await expect(screen.getByRole('menu')).toBeVisible()
    await closeMenus(userEvent)
  },
})

export const DisabledItemIgnoresClicks = meta.story({
  render: (args) => <ComposedContextMenu {...args} disabledItem />,
  play: async ({ args, canvas, userEvent }) => {
    const menu = await openContextMenu(canvas, userEvent)
    const archive = within(menu).getByRole('menuitem', {
      name: 'Archive Already archived',
    })
    await expect(archive).toHaveAttribute('aria-disabled', 'true')
    await fireEvent.click(archive)
    await expect(args.onAction).not.toHaveBeenCalled()
    await closeMenus(userEvent)
  },
})

export const DisabledItemIgnoresEnter = meta.story({
  render: (args) => <ComposedContextMenu {...args} disabledItem />,
  play: async ({ args, canvas, userEvent }) => {
    const menu = await openContextMenu(canvas, userEvent)
    await userEvent.keyboard('{ArrowDown}{ArrowDown}{ArrowDown}')
    await waitFor(() =>
      expect(
        within(menu).getByRole('menuitem', {
          name: 'Archive Already archived',
        }),
      ).toHaveFocus(),
    )
    await userEvent.keyboard('{Enter}')
    await expect(screen.getByRole('menu')).toBeVisible()
    await expect(args.onAction).not.toHaveBeenCalled()
    await closeMenus(userEvent)
  },
})

export const NamesEachGroupByItsLabel = meta.story({
  render: (args) => (
    <ComposedContextMenu {...args} checkboxItems label="Actions" />
  ),
  play: async ({ canvas, userEvent }) => {
    const menu = await openContextMenu(canvas, userEvent)
    await expect(
      within(menu).getByRole('group', { name: 'Actions' }),
    ).toBeVisible()
    await expect(
      within(menu).getByRole('group', { name: 'Panels' }),
    ).toBeVisible()
    await closeMenus(userEvent)
  },
})

export const LeavesTheShortcutOutOfTheItemName = meta.story({
  render: (args) => <ComposedContextMenu {...args} shortcuts />,
  play: async ({ canvas, userEvent }) => {
    const menu = await openContextMenu(canvas, userEvent)
    await waitFor(() => expect(within(menu).getByText('⌘E')).toBeVisible())
    await expect(within(menu).getAllByRole('menuitem')[0]).toHaveAccessibleName(
      'Edit',
    )
    await closeMenus(userEvent)
  },
})

export const KeepsAMinimumWidthWithShortLabels = meta.story({
  render: (args) => <ComposedContextMenu {...args} icons={false} />,
  play: async ({ canvas, userEvent }) => {
    const menu = await openContextMenu(canvas, userEvent)
    await Promise.all(
      menu
        .getAnimations({ subtree: true })
        .map((animation) => animation.finished),
    )
    await expect(menu.getBoundingClientRect().width).toBeGreaterThanOrEqual(160)
    await closeMenus(userEvent)
  },
})

export const AlignsAnInsetLabelWithLabelsAfterIcons = meta.story({
  render: (args) => <ComposedContextMenu {...args} inset />,
  play: async ({ canvas, userEvent }) => {
    const menu = await openContextMenu(canvas, userEvent)
    await Promise.all(
      menu
        .getAnimations({ subtree: true })
        .map((animation) => animation.finished),
    )
    await expect(
      textStart(within(menu).getByRole('menuitem', { name: 'Archive' })),
    ).toBeCloseTo(
      textStart(within(menu).getByRole('menuitem', { name: 'Edit' })),
      0,
    )
    await closeMenus(userEvent)
  },
})

export const PutsTheCheckAfterTheLabel = meta.story({
  render: (args) => <ComposedContextMenu {...args} checkboxItems radioGroup />,
  play: async ({ canvas, userEvent }) => {
    const menu = await openContextMenu(canvas, userEvent)
    for (const item of [
      within(menu).getByRole('menuitemradio', { name: 'Comfortable' }),
      within(menu).getByRole('menuitemcheckbox', { name: 'Toolbar' }),
    ]) {
      const { indicator, label } = labelAndIndicatorOf(item)
      await expect(indicator.left).toBeGreaterThanOrEqual(label.right)
    }
    await closeMenus(userEvent)
  },
})

export const TogglesACheckboxItemAndStaysOpen = meta.story({
  render: (args) => <ComposedContextMenu {...args} checkboxItems />,
  play: async ({ args, canvas, userEvent }) => {
    const menu = await openContextMenu(canvas, userEvent)
    const sidebar = within(menu).getByRole('menuitemcheckbox', {
      name: 'Sidebar',
    })
    await expect(sidebar).toHaveAttribute('aria-checked', 'false')
    await userEvent.click(sidebar)
    await expect(args.onCheckedChange).toHaveBeenCalledWith(
      true,
      expect.anything(),
    )
    await expect(screen.getByRole('menu')).toBeVisible()
    await expect(sidebar).toHaveAttribute('aria-checked', 'true')
    await closeMenus(userEvent)
  },
})

export const TogglesASwitchItemOff = meta.story({
  render: (args) => (
    <ComposedContextMenu {...args} checkboxItems checkboxVariant="switch" />
  ),
  play: async ({ args, canvas, userEvent }) => {
    const menu = await openContextMenu(canvas, userEvent)
    const toolbar = within(menu).getByRole('menuitemcheckbox', {
      name: 'Toolbar',
    })
    await userEvent.click(toolbar)
    await expect(args.onCheckedChange).toHaveBeenCalledWith(
      false,
      expect.anything(),
    )
    await expect(toolbar).toHaveAttribute('aria-checked', 'false')
    await closeMenus(userEvent)
  },
})

export const KeepsTheIconOfASwitchItemBesideItsLabel = meta.story({
  render: (args) => (
    <ComposedContextMenu
      {...args}
      checkboxIcons
      checkboxItems
      checkboxVariant="switch"
    />
  ),
  play: async ({ canvas, userEvent }) => {
    const menu = await openContextMenu(canvas, userEvent)
    const item = within(menu).getByRole('menuitemcheckbox', { name: 'Sidebar' })
    const plain = within(menu).getByRole('menuitemcheckbox', {
      name: 'Toolbar',
    })
    const icon = item.querySelector('svg')?.getBoundingClientRect() as DOMRect
    await expect(textStart(item)).toBeGreaterThan(icon.right)
    await expect(item.offsetHeight).toBe(plain.offsetHeight)
    await closeMenus(userEvent)
  },
})

export const ChecksOnlyTheRadioItemPicked = meta.story({
  render: (args) => <ComposedContextMenu {...args} radioGroup />,
  play: async ({ args, canvas, userEvent }) => {
    const menu = await openContextMenu(canvas, userEvent)
    const comfortable = within(menu).getByRole('menuitemradio', {
      name: 'Comfortable',
    })
    const compact = within(menu).getByRole('menuitemradio', {
      name: 'Compact',
    })
    await expect(comfortable).toHaveAttribute('aria-checked', 'true')
    await userEvent.click(compact)
    await expect(args.onValueChange).toHaveBeenCalledWith(
      'compact',
      expect.anything(),
    )
    await expect(compact).toHaveAttribute('aria-checked', 'true')
    await expect(comfortable).toHaveAttribute('aria-checked', 'false')
    await closeMenus(userEvent)
  },
})

export const RendersALinkItemAsALink = meta.story({
  render: (args) => <ComposedContextMenu {...args} linkItem />,
  play: async ({ canvas, userEvent }) => {
    const menu = await openContextMenu(canvas, userEvent)
    await expect(
      within(menu).getByRole('menuitem', { name: 'Documentation' }),
    ).toHaveAttribute('href', '#documentation')
    await closeMenus(userEvent)
  },
})

export const OpensASubmenuWithArrowRight = meta.story({
  render: (args) => <ComposedContextMenu {...args} submenu />,
  play: async ({ canvas, userEvent }) => {
    const share = await openSubmenu(canvas, userEvent)
    await expect(share).toHaveAttribute('data-popup-open')
    // Base UI drops aria-expanded from a submenu trigger opened by keyboard on
    // Apple platforms, so that VoiceOver reads the first item of the submenu.
    await expect(share).not.toHaveAttribute('aria-expanded', 'false')
    await closeMenus(userEvent)
  },
})

export const ClosesEveryMenuAfterASubmenuSelection = meta.story({
  render: (args) => <ComposedContextMenu {...args} submenu />,
  play: async ({ args, canvas, userEvent }) => {
    await openSubmenu(canvas, userEvent)
    await userEvent.click(screen.getByRole('menuitem', { name: 'Copy link' }))
    await expect(args.onAction).toHaveBeenCalledWith('copy-link')
    await waitFor(() => expect(screen.queryByRole('menu')).toBeNull())
    await expect(screen.queryByRole('menu')).toBeNull()
  },
})

export const ShowsFocusOutlineFromKeyboard = meta.story({
  play: async ({ canvas, userEvent }) => {
    const menu = await openContextMenu(canvas, userEvent)
    const edit = within(menu).getByRole('menuitem', { name: 'Edit' })
    await userEvent.keyboard('{ArrowDown}')
    await waitFor(() => expect(edit).toHaveFocus(), { timeout: 5000 })
    await expect(getComputedStyle(edit).outlineStyle).toBe('solid')
    await closeMenus(userEvent)
  },
})

export const DisabledCheckboxItemIgnoresEnter = meta.story({
  render: (args) => (
    <ComposedContextMenu {...args} checkboxItems disabledCheckboxItem />
  ),
  play: async ({ args, canvas, userEvent }) => {
    const menu = await openContextMenu(canvas, userEvent)
    const sidebar = within(menu).getByRole('menuitemcheckbox', {
      name: 'Sidebar',
    })
    await expect(sidebar).toHaveAttribute('aria-disabled', 'true')
    await userEvent.keyboard('{ArrowDown>5/}')
    await waitFor(() => expect(sidebar).toHaveFocus())
    await userEvent.keyboard('{Enter}')
    await expect(args.onCheckedChange).not.toHaveBeenCalled()
    await expect(sidebar).toHaveAttribute('aria-checked', 'false')
    await closeMenus(userEvent)
  },
})

export const DisabledSubmenuIgnoresArrowRight = meta.story({
  render: (args) => <ComposedContextMenu {...args} disabledSubmenu submenu />,
  play: async ({ canvas, userEvent }) => {
    const menu = await openContextMenu(canvas, userEvent)
    const share = within(menu).getByRole('menuitem', { name: 'Share' })
    await expect(share).toHaveAttribute('aria-disabled', 'true')
    await userEvent.keyboard('{ArrowDown}{ArrowDown}{ArrowDown}{ArrowDown}')
    await waitFor(() => expect(share).toHaveFocus())
    await userEvent.keyboard('{ArrowRight}')
    await expect(share).toHaveFocus()
    await expect(screen.getAllByRole('menu')).toHaveLength(1)
    await closeMenus(userEvent)
  },
})
