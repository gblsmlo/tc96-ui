import { Menu } from '@tc96/primitives/menu'
import { expect, fireEvent, fn, screen, waitFor, within } from 'storybook/test'
import preview from '../../../.storybook/preview'
import {
  ComposedMenu,
  DialogFromMenu,
  EveryKindBody,
  type MenuActionArgs,
  MenuCanvas,
  menuTriggerName,
  RadioGroupInSubmenuBody,
} from './menu-fixtures.tsx'

type UserEvent = {
  click: (element: Element) => Promise<void>
  keyboard: (text: string) => Promise<void>
}

type Canvas = Pick<ReturnType<typeof within>, 'getByRole'>

const triggerIn = (canvas: Canvas) =>
  canvas.getByRole('button', { name: menuTriggerName })

const openMenu = async (canvas: Canvas, userEvent: UserEvent) => {
  await userEvent.click(triggerIn(canvas))
  const menu = await screen.findByRole('menu')
  await waitFor(() => expect(menu).toBeVisible())
  return menu
}

const closeMenus = async (userEvent: UserEvent) => {
  const open = screen.queryAllByRole('menu').length
  for (let index = 0; index < open; index++)
    await userEvent.keyboard('{Escape}')
  await waitFor(() => expect(screen.queryByRole('menu')).toBeNull())
}

const openSubmenu = async (canvas: Canvas, userEvent: UserEvent) => {
  const menu = await openMenu(canvas, userEvent)
  const share = within(menu).getByRole('menuitem', { name: 'Share' })
  await userEvent.keyboard('{ArrowDown}{ArrowDown}{ArrowDown}{ArrowDown}')
  await expect(share).toHaveFocus()
  await userEvent.keyboard('{ArrowRight}')
  await waitFor(() => expect(screen.getAllByRole('menu')).toHaveLength(2))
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

const iconEnd = (item: HTMLElement) =>
  item.querySelector('svg')?.getBoundingClientRect().right as number

const labelAndIndicatorOf = (item: HTMLElement) => ({
  indicator: item
    .querySelector(':scope > span:last-child')
    ?.getBoundingClientRect() as DOMRect,
  label: item
    .querySelector(':scope > span:first-child')
    ?.getBoundingClientRect() as DOMRect,
})

const meta = preview.type<{ args: MenuActionArgs }>().meta({
  title: 'Primitives/Menu/Behaviors',
  component: Menu,
  tags: ['!autodocs'],
  args: {
    onAction: fn(),
    onCheckedChange: fn(),
    onOpenChange: fn(),
    onValueChange: fn(),
  },
  argTypes: { onOpenChange: { control: false } },
  render: (args) => <ComposedMenu {...args} />,
})

export const OpensOnClick = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    const trigger = triggerIn(canvas)
    await expect(trigger).toHaveAttribute('aria-expanded', 'false')
    const menu = await openMenu(canvas, userEvent)
    await expect(args.onOpenChange).toHaveBeenCalledWith(
      true,
      expect.anything(),
    )
    await expect(trigger).toHaveAttribute('aria-expanded', 'true')
    await expect(within(menu).getAllByRole('menuitem')).toHaveLength(4)
    await closeMenus(userEvent)
  },
})

export const OpensOnHover = meta.story({
  render: (args) => <ComposedMenu {...args} openOnHover />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.hover(triggerIn(canvas))
    await expect(await screen.findByRole('menu')).toBeVisible()
    await closeMenus(userEvent)
  },
})

export const ClosesOnEscape = meta.story({
  play: async ({ canvas, userEvent }) => {
    await openMenu(canvas, userEvent)
    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(screen.queryByRole('menu')).toBeNull())
    await waitFor(() => expect(triggerIn(canvas)).toHaveFocus())
    await expect(triggerIn(canvas)).toHaveAttribute('aria-expanded', 'false')
  },
})

export const ArrowKeysMoveBetweenItems = meta.story({
  play: async ({ canvas, userEvent }) => {
    const menu = await openMenu(canvas, userEvent)
    const edit = within(menu).getByRole('menuitem', { name: 'Edit' })
    await userEvent.keyboard('{ArrowDown}')
    await expect(edit).toHaveFocus()
    await userEvent.keyboard('{ArrowDown}')
    await expect(
      within(menu).getByRole('menuitem', { name: 'Duplicate' }),
    ).toHaveFocus()
    await userEvent.keyboard('{ArrowUp}')
    await expect(edit).toHaveFocus()
    await closeMenus(userEvent)
  },
})

export const JumpsToTheItemThatStartsWithTheTypedLetter = meta.story({
  play: async ({ canvas, userEvent }) => {
    const menu = await openMenu(canvas, userEvent)
    await userEvent.keyboard('{ArrowDown}')
    await expect(
      within(menu).getByRole('menuitem', { name: 'Edit' }),
    ).toHaveFocus()
    await userEvent.keyboard('a')
    await waitFor(() =>
      expect(
        within(menu).getByRole('menuitem', { name: 'Archive' }),
      ).toHaveFocus(),
    )
    await closeMenus(userEvent)
  },
})

export const RunsTheFocusedItemOnEnter = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    await openMenu(canvas, userEvent)
    await userEvent.keyboard('{ArrowDown}')
    await expect(screen.getByRole('menuitem', { name: 'Edit' })).toHaveFocus()
    await userEvent.keyboard('{Enter}')
    await waitFor(() => expect(screen.queryByRole('menu')).toBeNull())
    await expect(args.onAction).toHaveBeenCalledWith('edit')
  },
})

export const ClosesAndReturnsFocusAfterASelection = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    const menu = await openMenu(canvas, userEvent)
    await userEvent.click(
      within(menu).getByRole('menuitem', { name: 'Duplicate' }),
    )
    await expect(args.onAction).toHaveBeenCalledWith('duplicate')
    await waitFor(() => expect(screen.queryByRole('menu')).toBeNull())
    await waitFor(() => expect(triggerIn(canvas)).toHaveFocus())
    await expect(triggerIn(canvas)).toHaveFocus()
  },
})

export const RunsADestructiveAction = meta.story({
  render: (args) => <ComposedMenu {...args} destructiveItem />,
  play: async ({ args, canvas, userEvent }) => {
    const menu = await openMenu(canvas, userEvent)
    await userEvent.click(
      within(menu).getByRole('menuitem', { name: 'Delete' }),
    )
    await waitFor(() => expect(screen.queryByRole('menu')).toBeNull())
    await expect(args.onAction).toHaveBeenCalledWith('delete')
  },
})

export const DisabledItemIgnoresClicks = meta.story({
  render: (args) => <ComposedMenu {...args} disabledItem />,
  play: async ({ args, canvas, userEvent }) => {
    const menu = await openMenu(canvas, userEvent)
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
  render: (args) => <ComposedMenu {...args} disabledItem />,
  play: async ({ args, canvas, userEvent }) => {
    const menu = await openMenu(canvas, userEvent)
    await userEvent.keyboard('{ArrowDown}{ArrowDown}{ArrowDown}')
    await expect(
      within(menu).getByRole('menuitem', { name: 'Archive Already archived' }),
    ).toHaveFocus()
    await userEvent.keyboard('{Enter}')
    await expect(screen.getByRole('menu')).toBeVisible()
    await expect(args.onAction).not.toHaveBeenCalled()
    await closeMenus(userEvent)
  },
})

export const StaysOpenWhenItemsDoNotCloseIt = meta.story({
  render: (args) => <ComposedMenu {...args} closeOnClick={false} />,
  play: async ({ args, canvas, userEvent }) => {
    const menu = await openMenu(canvas, userEvent)
    const edit = within(menu).getByRole('menuitem', { name: 'Edit' })
    await userEvent.click(edit)
    await userEvent.click(edit)
    await expect(args.onAction).toHaveBeenCalledTimes(2)
    await expect(screen.getByRole('menu')).toBeVisible()
    await closeMenus(userEvent)
  },
})

export const NamesEachGroupByItsLabel = meta.story({
  render: (args) => <ComposedMenu {...args} checkboxItems label="Actions" />,
  play: async ({ canvas, userEvent }) => {
    const menu = await openMenu(canvas, userEvent)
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
  render: (args) => <ComposedMenu {...args} shortcuts />,
  play: async ({ canvas, userEvent }) => {
    const menu = await openMenu(canvas, userEvent)
    await expect(within(menu).getByText('⌘E')).toBeVisible()
    await expect(within(menu).getAllByRole('menuitem')[0]).toHaveAccessibleName(
      'Edit',
    )
    await closeMenus(userEvent)
  },
})

export const AlignsTheLabelsOfEveryKindOfItem = meta.story({
  render: (args) => <ComposedMenu {...args} body={<EveryKindBody />} />,
  play: async ({ canvas, userEvent }) => {
    const menu = await openMenu(canvas, userEvent)
    const withIcon = [
      within(menu).getByRole('menuitem', { name: 'Edit' }),
      within(menu).getByRole('menuitem', { name: 'Documentation' }),
      within(menu).getByRole('menuitem', { name: 'Share' }),
      within(menu).getByRole('menuitemcheckbox', { name: 'Sidebar' }),
      within(menu).getByRole('menuitemcheckbox', { name: 'Show archived' }),
      within(menu).getByRole('menuitemradio', { name: 'Move to trash' }),
    ]
    await Promise.all(
      menu
        .getAnimations({ subtree: true })
        .map((animation) => animation.finished),
    )
    const start = textStart(withIcon[0] as HTMLElement)
    for (const item of withIcon) {
      await expect(textStart(item) - iconEnd(item)).toBeCloseTo(8, 0)
      await expect(textStart(item)).toBeCloseTo(start, 0)
    }
    await expect(
      textStart(within(menu).getByRole('menuitem', { name: 'Archive' })),
    ).toBeCloseTo(start, 0)
    await closeMenus(userEvent)
  },
})

export const PutsTheCheckAfterTheLabel = meta.story({
  render: (args) => <ComposedMenu {...args} checkboxItems radioGroup />,
  play: async ({ canvas, userEvent }) => {
    const menu = await openMenu(canvas, userEvent)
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
  render: (args) => <ComposedMenu {...args} checkboxItems />,
  play: async ({ args, canvas, userEvent }) => {
    const menu = await openMenu(canvas, userEvent)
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
    <ComposedMenu {...args} checkboxItems checkboxVariant="switch" />
  ),
  play: async ({ args, canvas, userEvent }) => {
    const menu = await openMenu(canvas, userEvent)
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

export const ChecksOnlyTheRadioItemPicked = meta.story({
  render: (args) => <ComposedMenu {...args} radioGroup />,
  play: async ({ args, canvas, userEvent }) => {
    const menu = await openMenu(canvas, userEvent)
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
  render: (args) => <ComposedMenu {...args} linkItem />,
  play: async ({ canvas, userEvent }) => {
    const menu = await openMenu(canvas, userEvent)
    await expect(
      within(menu).getByRole('menuitem', { name: 'Documentation' }),
    ).toHaveAttribute('href', '#documentation')
    await closeMenus(userEvent)
  },
})

export const OpensASubmenuWithArrowRight = meta.story({
  render: (args) => <ComposedMenu {...args} submenu />,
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
  render: (args) => <ComposedMenu {...args} submenu />,
  play: async ({ args, canvas, userEvent }) => {
    await openSubmenu(canvas, userEvent)
    await userEvent.click(screen.getByRole('menuitem', { name: 'Copy link' }))
    await expect(args.onAction).toHaveBeenCalledWith('copy-link')
    await waitFor(() => expect(screen.queryByRole('menu')).toBeNull())
    await expect(screen.queryByRole('menu')).toBeNull()
  },
})

export const ReportsTheValuePickedInASubmenu = meta.story({
  render: (args) => (
    <ComposedMenu
      {...args}
      align="start"
      body={<RadioGroupInSubmenuBody onValueChange={args.onValueChange} />}
    />
  ),
  play: async ({ args, canvas, userEvent }) => {
    const menu = await openMenu(canvas, userEvent)
    const status = within(menu).getByRole('menuitem', { name: /^Status/ })
    await userEvent.keyboard('{ArrowDown}{ArrowDown}{ArrowDown}')
    await expect(status).toHaveFocus()
    await userEvent.keyboard('{ArrowRight}')
    const review = await screen.findByRole('menuitemradio', {
      name: 'In review',
    })
    await userEvent.click(review)
    await expect(args.onValueChange).toHaveBeenCalledWith(
      'In review',
      expect.anything(),
    )
    await expect(screen.getAllByRole('menu')).toHaveLength(2)
    await expect(review).toHaveAttribute('aria-checked', 'true')
    await closeMenus(userEvent)
  },
})

export const OpensADialogFromAnItem = meta.story({
  render: () => <DialogFromMenu />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Project' }))
    await userEvent.click(
      await screen.findByRole('menuitem', { name: 'Settings…' }),
    )
    const dialog = await screen.findByRole('dialog', {
      name: 'Project settings',
    })
    await waitFor(() => expect(screen.queryByRole('menu')).toBeNull())
    await userEvent.click(within(dialog).getByRole('button', { name: 'Done' }))
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())
    await expect(screen.queryByRole('dialog')).toBeNull()
  },
})

export const ShowsFocusOutlineFromKeyboard = meta.story({
  play: async ({ canvas, userEvent }) => {
    const menu = await openMenu(canvas, userEvent)
    await userEvent.keyboard('{ArrowDown}')
    const edit = within(menu).getByRole('menuitem', { name: 'Edit' })
    await expect(edit).toHaveFocus()
    await expect(getComputedStyle(edit).outlineStyle).toBe('solid')
    await closeMenus(userEvent)
  },
})

export const DisabledCheckboxItemIgnoresEnter = meta.story({
  render: (args) => (
    <ComposedMenu {...args} checkboxItems disabledCheckboxItem />
  ),
  play: async ({ args, canvas, userEvent }) => {
    const menu = await openMenu(canvas, userEvent)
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
  render: (args) => <ComposedMenu {...args} disabledSubmenu submenu />,
  play: async ({ canvas, userEvent }) => {
    const menu = await openMenu(canvas, userEvent)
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

export const OpensBesideTheTriggerOnTheInlineEnd = meta.story({
  render: (args) => <ComposedMenu {...args} side="inline-end" />,
  decorators: [MenuCanvas],
  play: async ({ canvas, userEvent }) => {
    const menu = await openMenu(canvas, userEvent)
    await Promise.all(
      menu
        .getAnimations({ subtree: true })
        .map((animation) => animation.finished),
    )
    await expect(menu.getBoundingClientRect().left).toBeGreaterThanOrEqual(
      triggerIn(canvas).getBoundingClientRect().right,
    )
    await closeMenus(userEvent)
  },
})
