import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  Menu,
  MenuCheckboxItem,
  MenuGroup,
  MenuGroupLabel,
  MenuItem,
  MenuLinkItem,
  MenuPopup,
  MenuPortal,
  MenuRadioGroup,
  MenuRadioItem,
  MenuSeparator,
  MenuShortcut,
  MenuSub,
  MenuSubPopup,
  MenuSubTrigger,
  MenuTrigger,
} from '@tc96/primitives/menu'
import { expect, fn, screen, userEvent, waitFor, within } from 'storybook/test'
import {
  ComposedMenu,
  DialogFromMenu,
  HeaderOverGroupsBody,
  LabelledGroupsBody,
  menuControlArgs,
  RadioGroupInSubmenuBody,
  TwoLineItemsBody,
  TwoLineRadioItemsBody,
} from './menu-layouts.tsx'

const onAction = fn()
const onCheckedChange = fn()
const onValueChange = fn()

const getTrigger = (canvasElement: HTMLElement) =>
  within(canvasElement).getByRole('button', { name: menuControlArgs.trigger })

const openMenu = async (canvasElement: HTMLElement) => {
  await userEvent.click(getTrigger(canvasElement))
  return screen.findByRole('menu')
}

const closeMenus = async () => {
  const open = screen.queryAllByRole('menu').length
  for (let index = 0; index < open; index++)
    await userEvent.keyboard('{Escape}')
  await waitFor(() => expect(screen.queryByRole('menu')).toBeNull())
}

async function expectIndicatorAfterLabel(item: HTMLElement) {
  const label = item.querySelector<HTMLElement>(':scope > span:first-child')
  const indicator = item.querySelector<HTMLElement>(':scope > span:last-child')
  if (!label || !indicator || label === indicator)
    throw new Error('The item did not render its label and indicator.')
  await expect(indicator.getBoundingClientRect().left).toBeGreaterThanOrEqual(
    label.getBoundingClientRect().right,
  )
}

function textStart(item: HTMLElement) {
  const walker = document.createTreeWalker(item, NodeFilter.SHOW_TEXT)
  const text = walker.nextNode()
  if (!text) throw new Error('The item has no text.')
  const range = document.createRange()
  range.selectNodeContents(text)
  return range.getBoundingClientRect().left
}

const openSubmenu = async (canvasElement: HTMLElement) => {
  const menu = await openMenu(canvasElement)
  const share = within(menu).getByRole('menuitem', { name: 'Share' })
  await userEvent.keyboard('{ArrowDown}{ArrowDown}{ArrowDown}{ArrowDown}')
  await expect(share).toHaveFocus()
  await userEvent.keyboard('{ArrowRight}')
  await waitFor(() => expect(screen.getAllByRole('menu')).toHaveLength(2))
  return share
}

const describe = (story: string) => ({ docs: { description: { story } } })

const meta = {
  args: { defaultOpen: false, onOpenChange: fn() },
  argTypes: { onOpenChange: { control: false } },
  beforeEach: () => {
    onAction.mockClear()
    onCheckedChange.mockClear()
    onValueChange.mockClear()
  },
  component: Menu,
  parameters: { layout: 'centered' },
  render: ({ defaultOpen, onOpenChange }) => (
    <ComposedMenu
      {...menuControlArgs}
      defaultOpen={defaultOpen}
      onAction={onAction}
      onOpenChange={onOpenChange}
    />
  ),
  subcomponents: {
    MenuCheckboxItem,
    MenuGroup,
    MenuGroupLabel,
    MenuItem,
    MenuLinkItem,
    MenuPopup,
    MenuPortal,
    MenuRadioGroup,
    MenuRadioItem,
    MenuSeparator,
    MenuShortcut,
    MenuSub,
    MenuSubPopup,
    MenuSubTrigger,
    MenuTrigger,
  },
  title: 'Primitives/Menu',
} satisfies Meta<typeof Menu>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  play: async ({ args, canvasElement }) => {
    const trigger = getTrigger(canvasElement)
    await expect(trigger).toHaveAttribute('aria-expanded', 'false')
    const menu = await openMenu(canvasElement)
    await expect(trigger).toHaveAttribute('aria-expanded', 'true')
    await expect(args.onOpenChange).toHaveBeenCalledWith(
      true,
      expect.anything(),
    )
    await expect(within(menu).getAllByRole('menuitem')).toHaveLength(4)
    await closeMenus()
  },
}

export const OpenOnHover: Story = {
  render: () => (
    <ComposedMenu {...menuControlArgs} defaultOpen={false} openOnHover />
  ),
  play: async ({ canvasElement }) => {
    await userEvent.hover(getTrigger(canvasElement))
    await expect(await screen.findByRole('menu')).toBeVisible()
    await closeMenus()
  },
}

export const IconTrigger: Story = {
  parameters: describe(
    'An icon button opens the menu, named by its `aria-label`, with the popup aligned to its end. For actions on a row, a card or a toolbar, where a text button takes too much room.',
  ),
  render: () => (
    <ComposedMenu
      {...menuControlArgs}
      align="end"
      defaultOpen={false}
      iconTrigger
    />
  ),
}

export const InlineEndSide: Story = {
  decorators: [
    (Story) => (
      <div className="p-24">
        <Story />
      </div>
    ),
  ],
  render: () => (
    <ComposedMenu {...menuControlArgs} defaultOpen={false} side="inline-end" />
  ),
  play: async ({ canvasElement }) => {
    const menu = await openMenu(canvasElement)
    const popup = menu.closest<HTMLElement>('[data-side]') ?? menu
    await expect(popup).toHaveAttribute('data-side', 'inline-end')
    await expect(menu.getBoundingClientRect().left).toBeGreaterThanOrEqual(
      getTrigger(canvasElement).getBoundingClientRect().right,
    )
    await closeMenus()
  },
}

export const DestructiveItem: Story = {
  render: () => (
    <ComposedMenu
      {...menuControlArgs}
      defaultOpen={false}
      destructiveItem
      onAction={onAction}
    />
  ),
  play: async ({ canvasElement }) => {
    const menu = await openMenu(canvasElement)
    const remove = within(menu).getByRole('menuitem', { name: 'Delete' })
    await expect(remove).toHaveAttribute('data-variant', 'destructive')
    await userEvent.click(remove)
    await expect(onAction).toHaveBeenCalledWith('delete')
    await waitFor(() => expect(screen.queryByRole('menu')).toBeNull())
  },
}

export const DisabledItem: Story = {
  render: () => (
    <ComposedMenu
      {...menuControlArgs}
      defaultOpen={false}
      disabledItem
      onAction={onAction}
    />
  ),
  play: async ({ canvasElement }) => {
    const menu = await openMenu(canvasElement)
    const archive = within(menu).getByRole('menuitem', {
      name: 'Archive Already archived',
    })
    await expect(archive).toHaveAttribute('aria-disabled', 'true')
    await userEvent.click(archive, { pointerEventsCheck: 0 })
    await expect(onAction).not.toHaveBeenCalled()
    await closeMenus()
  },
}

export const WithGroupLabel: Story = {
  render: () => (
    <ComposedMenu
      {...menuControlArgs}
      checkboxItems
      defaultOpen={false}
      label="Actions"
    />
  ),
  play: async ({ canvasElement }) => {
    const menu = await openMenu(canvasElement)
    await expect(
      within(menu).getByRole('group', { name: 'Actions' }),
    ).toBeVisible()
    await expect(
      within(menu).getByRole('group', { name: 'Panels' }),
    ).toBeVisible()
    await closeMenus()
  },
}

export const WithShortcuts: Story = {
  render: () => (
    <ComposedMenu {...menuControlArgs} defaultOpen={false} shortcuts />
  ),
  play: async ({ canvasElement }) => {
    const menu = await openMenu(canvasElement)
    const edit = within(menu).getByRole('menuitem', { name: 'Edit' })
    await expect(edit).toHaveTextContent('⌘E')
    await closeMenus()
  },
}

export const InsetItem: Story = {
  render: () => <ComposedMenu {...menuControlArgs} defaultOpen={false} inset />,
  play: async ({ canvasElement }) => {
    const menu = await openMenu(canvasElement)
    const archive = within(menu).getByRole('menuitem', { name: 'Archive' })
    const edit = within(menu).getByRole('menuitem', { name: 'Edit' })
    await expect(archive).toHaveAttribute('data-inset', 'true')
    await expect(textStart(archive)).toBeCloseTo(textStart(edit), 0)
    await closeMenus()
  },
}

export const KeepOpenOnClick: Story = {
  render: () => (
    <ComposedMenu
      {...menuControlArgs}
      closeOnClick={false}
      defaultOpen={false}
      onAction={onAction}
    />
  ),
  play: async ({ canvasElement }) => {
    const menu = await openMenu(canvasElement)
    await userEvent.click(within(menu).getByRole('menuitem', { name: 'Edit' }))
    await userEvent.click(within(menu).getByRole('menuitem', { name: 'Edit' }))
    await expect(onAction).toHaveBeenCalledTimes(2)
    await expect(screen.getByRole('menu')).toBeVisible()
    await closeMenus()
  },
}

export const WithCheckboxItems: Story = {
  render: () => (
    <ComposedMenu
      {...menuControlArgs}
      checkboxItems
      defaultOpen={false}
      onCheckedChange={onCheckedChange}
      radioGroup
    />
  ),
  play: async ({ canvasElement }) => {
    const menu = await openMenu(canvasElement)
    const toolbar = within(menu).getByRole('menuitemcheckbox', {
      name: 'Toolbar',
    })
    const sidebar = within(menu).getByRole('menuitemcheckbox', {
      name: 'Sidebar',
    })
    await expectIndicatorAfterLabel(toolbar)
    await expectIndicatorAfterLabel(
      within(menu).getByRole('menuitemradio', { name: 'Comfortable' }),
    )
    await expect(toolbar).toHaveAttribute('aria-checked', 'true')
    await expect(sidebar).toHaveAttribute('aria-checked', 'false')
    await userEvent.click(sidebar)
    await expect(sidebar).toHaveAttribute('aria-checked', 'true')
    await expect(onCheckedChange).toHaveBeenCalledWith(true, expect.anything())
    await expect(screen.getByRole('menu')).toBeVisible()
    await closeMenus()
  },
}

export const WithSwitchItems: Story = {
  render: () => (
    <ComposedMenu
      {...menuControlArgs}
      checkboxItems
      checkboxVariant="switch"
      defaultOpen={false}
      onCheckedChange={onCheckedChange}
    />
  ),
  play: async ({ canvasElement }) => {
    const menu = await openMenu(canvasElement)
    const toolbar = within(menu).getByRole('menuitemcheckbox', {
      name: 'Toolbar',
    })
    await userEvent.click(toolbar)
    await expect(toolbar).toHaveAttribute('aria-checked', 'false')
    await expect(onCheckedChange).toHaveBeenCalledWith(false, expect.anything())
    await closeMenus()
  },
}

export const WithRadioGroup: Story = {
  render: () => (
    <ComposedMenu
      {...menuControlArgs}
      defaultOpen={false}
      onValueChange={onValueChange}
      radioGroup
    />
  ),
  play: async ({ canvasElement }) => {
    const menu = await openMenu(canvasElement)
    const comfortable = within(menu).getByRole('menuitemradio', {
      name: 'Comfortable',
    })
    await expect(comfortable).toHaveAttribute('aria-checked', 'true')
    const compact = within(menu).getByRole('menuitemradio', {
      name: 'Compact',
    })
    await userEvent.click(compact)
    await expect(compact).toHaveAttribute('aria-checked', 'true')
    await expect(comfortable).toHaveAttribute('aria-checked', 'false')
    await expect(onValueChange).toHaveBeenCalledWith(
      'compact',
      expect.anything(),
    )
    await closeMenus()
  },
}

export const WithLinkItem: Story = {
  render: () => (
    <ComposedMenu {...menuControlArgs} defaultOpen={false} linkItem />
  ),
  play: async ({ canvasElement }) => {
    const menu = await openMenu(canvasElement)
    const link = within(menu).getByRole('menuitem', { name: 'Documentation' })
    await expect(link.tagName).toBe('A')
    await expect(link).toHaveAttribute('href', '#documentation')
    await closeMenus()
  },
}

export const WithSubmenu: Story = {
  render: () => (
    <ComposedMenu {...menuControlArgs} defaultOpen={false} submenu />
  ),
  play: async ({ canvasElement }) => {
    const share = await openSubmenu(canvasElement)
    await expect(share).toHaveAttribute('aria-haspopup', 'menu')
    await expect(share).toHaveAttribute('data-popup-open')
    await closeMenus()
  },
}

export const LabelledGroups: Story = {
  parameters: describe(
    'Each set of actions sits in a `MenuGroup` under its `MenuGroupLabel`, with a `MenuSeparator` between sets and the destructive item last. For menus with more than one kind of action.',
  ),
  render: () => (
    <ComposedMenu {...menuControlArgs} defaultOpen={false}>
      <LabelledGroupsBody />
    </ComposedMenu>
  ),
}

export const HeaderOverGroups: Story = {
  parameters: describe(
    'The first `MenuGroupLabel` holds a header with an icon or avatar, a name and a muted line, over the actions on what it names; the destructive item stays last. For menus about one record or one person.',
  ),
  render: () => (
    <ComposedMenu {...menuControlArgs} align="start" defaultOpen={false}>
      <HeaderOverGroupsBody />
    </ComposedMenu>
  ),
}

export const TwoLineItems: Story = {
  parameters: describe(
    'Each item holds a leading icon and a name over a muted line, under a group label, with a centered item after a separator that opens the full list. For short feeds of recent entries.',
  ),
  render: () => (
    <ComposedMenu {...menuControlArgs} align="start" defaultOpen={false}>
      <TwoLineItemsBody />
    </ComposedMenu>
  ),
}

export const TwoLineRadioItems: Story = {
  parameters: describe(
    'A labelled `MenuRadioGroup` whose items hold a leading icon and a name over a muted line, with the check of the chosen one at the end. For picking one option that needs a word of explanation.',
  ),
  render: () => (
    <ComposedMenu {...menuControlArgs} align="start" defaultOpen={false}>
      <TwoLineRadioItemsBody />
    </ComposedMenu>
  ),
}

export const RadioGroupInSubmenu: Story = {
  parameters: describe(
    'A `MenuSubTrigger` shows the current value at its end and opens a `MenuSubPopup` with a `MenuRadioGroup` of the values, between plain actions. For a setting that sits among actions without taking their room.',
  ),
  render: () => (
    <ComposedMenu {...menuControlArgs} align="start" defaultOpen={false}>
      <RadioGroupInSubmenuBody onValueChange={onValueChange} />
    </ComposedMenu>
  ),
  play: async ({ canvasElement }) => {
    const menu = await openMenu(canvasElement)
    const status = within(menu).getByRole('menuitem', { name: /^Status/ })
    await userEvent.keyboard('{ArrowDown}{ArrowDown}{ArrowDown}')
    await expect(status).toHaveFocus()
    await userEvent.keyboard('{ArrowRight}')
    const review = await screen.findByRole('menuitemradio', {
      name: 'In review',
    })
    await userEvent.click(review)
    await expect(review).toHaveAttribute('aria-checked', 'true')
    await expect(onValueChange).toHaveBeenCalledWith(
      'In review',
      expect.anything(),
    )
    await expect(screen.getAllByRole('menu')).toHaveLength(2)
    await closeMenus()
  },
}

export const OpensADialog: Story = {
  render: () => <DialogFromMenu defaultOpen={false} />,
  play: async ({ canvasElement }) => {
    await userEvent.click(
      within(canvasElement).getByRole('button', { name: 'Project' }),
    )
    await userEvent.click(
      await screen.findByRole('menuitem', { name: 'Settings…' }),
    )
    const dialog = await screen.findByRole('dialog', {
      name: 'Project settings',
    })
    await waitFor(() => expect(screen.queryByRole('menu')).toBeNull())
    await userEvent.click(within(dialog).getByRole('button', { name: 'Done' }))
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())
  },
}

export const FocusOutlineOnKeyboard: Story = {
  tags: ['!dev', '!autodocs'],
  play: async ({ canvasElement }) => {
    const menu = await openMenu(canvasElement)
    await userEvent.keyboard('{ArrowDown}')
    const edit = within(menu).getByRole('menuitem', { name: 'Edit' })
    await expect(edit).toHaveFocus()
    await expect(getComputedStyle(edit).outlineStyle).toBe('solid')
    await closeMenus()
  },
}

export const ClosesOnSelect: Story = {
  tags: ['!dev', '!autodocs'],
  play: async ({ canvasElement }) => {
    const menu = await openMenu(canvasElement)
    await userEvent.click(
      within(menu).getByRole('menuitem', { name: 'Duplicate' }),
    )
    await expect(onAction).toHaveBeenCalledWith('duplicate')
    await waitFor(() => expect(screen.queryByRole('menu')).toBeNull())
    await expect(getTrigger(canvasElement)).toHaveFocus()
  },
}

export const SubmenuItemClosesAll: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <ComposedMenu
      {...menuControlArgs}
      defaultOpen={false}
      onAction={onAction}
      submenu
    />
  ),
  play: async ({ canvasElement }) => {
    await openSubmenu(canvasElement)
    await userEvent.click(screen.getByRole('menuitem', { name: 'Copy link' }))
    await expect(onAction).toHaveBeenCalledWith('copy-link')
    await waitFor(() => expect(screen.queryByRole('menu')).toBeNull())
  },
}
