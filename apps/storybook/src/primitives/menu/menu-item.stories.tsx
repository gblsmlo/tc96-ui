import {
  ArchiveIcon,
  BookOpenIcon,
  CopyIcon,
  PencilSimpleIcon,
  ShareNetworkIcon,
  SidebarIcon,
  TrashSimpleIcon,
} from '@phosphor-icons/react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Button } from '@tc96/primitives/button'
import {
  Menu,
  MenuCheckboxItem,
  MenuItem,
  type MenuItemProps,
  MenuLinkItem,
  MenuPopup,
  MenuRadioGroup,
  MenuRadioItem,
  MenuSeparator,
  MenuShortcut,
  MenuSub,
  MenuSubPopup,
  MenuSubTrigger,
  MenuTrigger,
} from '@tc96/primitives/menu'
import type { ReactNode } from 'react'
import { expect, screen, within } from 'storybook/test'

interface MenuItemStoryArgs {
  disabled: boolean
  icon: boolean
  label: string
  shortcut: boolean
  variant: NonNullable<MenuItemProps['variant']>
}

function OpenMenu({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <Menu modal={false} open>
      <MenuTrigger render={<Button variant="outline" />}>Open menu</MenuTrigger>
      <MenuPopup align="start">{children}</MenuPopup>
    </Menu>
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

function iconEnd(item: HTMLElement) {
  const icon = item.querySelector('svg')
  if (!icon) throw new Error('The item has no icon.')
  return icon.getBoundingClientRect().right
}

const meta = {
  args: {
    disabled: false,
    icon: true,
    label: 'Edit',
    shortcut: false,
    variant: 'default',
  },
  argTypes: {
    variant: { control: 'inline-radio', options: ['default', 'destructive'] },
  },
  component: MenuItem,
  decorators: [
    (Story) => (
      <div className="min-h-80">
        <Story />
      </div>
    ),
  ],
  parameters: { layout: 'padded' },
  render: ({ disabled, icon, label, shortcut, variant }) => (
    <OpenMenu>
      <MenuItem
        aria-keyshortcuts={shortcut ? 'Meta+E' : undefined}
        disabled={disabled}
        variant={variant}
      >
        {icon ? <PencilSimpleIcon aria-hidden="true" /> : null}
        {label}
        {shortcut ? <MenuShortcut>⌘E</MenuShortcut> : null}
      </MenuItem>
    </OpenMenu>
  ),
  tags: ['!autodocs'],
  title: 'Primitives/Menu/Menu Item',
} satisfies Meta<MenuItemStoryArgs>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  play: async () => {
    const item = await screen.findByRole('menuitem', { name: 'Edit' })
    await expect(textStart(item) - iconEnd(item)).toBeCloseTo(8, 0)
  },
}

export const EveryKind: Story = {
  render: ({ disabled, icon, label, shortcut, variant }) => {
    const leading = (node: ReactNode) => (icon ? node : null)
    const trailing = (keys: string) =>
      shortcut ? <MenuShortcut>{keys}</MenuShortcut> : null
    return (
      <OpenMenu>
        <MenuItem
          aria-keyshortcuts={shortcut ? 'Meta+E' : undefined}
          disabled={disabled}
          variant={variant}
        >
          {leading(<PencilSimpleIcon aria-hidden="true" />)}
          {label}
          {trailing('⌘E')}
        </MenuItem>
        <MenuItem
          aria-keyshortcuts={shortcut ? 'Meta+D' : undefined}
          disabled={disabled}
          variant={variant}
        >
          {leading(<CopyIcon aria-hidden="true" />)}
          Duplicate
          {trailing('⌘D')}
        </MenuItem>
        <MenuItem disabled={disabled} inset variant={variant}>
          Archive
        </MenuItem>
        <MenuLinkItem href="#documentation" variant={variant}>
          {leading(<BookOpenIcon aria-hidden="true" />)}
          Documentation
        </MenuLinkItem>
        <MenuSub>
          <MenuSubTrigger disabled={disabled}>
            {leading(<ShareNetworkIcon aria-hidden="true" />)}
            Share
          </MenuSubTrigger>
          <MenuSubPopup>
            <MenuItem>Copy link</MenuItem>
          </MenuSubPopup>
        </MenuSub>
        <MenuSeparator />
        <MenuCheckboxItem defaultChecked disabled={disabled}>
          {leading(<SidebarIcon aria-hidden="true" />)}
          Sidebar
        </MenuCheckboxItem>
        <MenuCheckboxItem defaultChecked disabled={disabled} variant="switch">
          {leading(<ArchiveIcon aria-hidden="true" />)}
          Show archived
        </MenuCheckboxItem>
        <MenuRadioGroup defaultValue="delete">
          <MenuRadioItem disabled={disabled} value="delete">
            {leading(<TrashSimpleIcon aria-hidden="true" />)}
            Move to trash
          </MenuRadioItem>
        </MenuRadioGroup>
      </OpenMenu>
    )
  },
  play: async () => {
    const menu = await screen.findByRole('menu')
    const withIcon = [
      within(menu).getByRole('menuitem', { name: 'Edit' }),
      within(menu).getByRole('menuitem', { name: 'Documentation' }),
      within(menu).getByRole('menuitem', { name: 'Share' }),
      within(menu).getByRole('menuitemcheckbox', { name: 'Sidebar' }),
      within(menu).getByRole('menuitemcheckbox', { name: 'Show archived' }),
      within(menu).getByRole('menuitemradio', { name: 'Move to trash' }),
    ]
    const start = textStart(withIcon[0] as HTMLElement)
    for (const item of withIcon) {
      await expect(textStart(item) - iconEnd(item)).toBeCloseTo(8, 0)
      await expect(textStart(item)).toBeCloseTo(start, 0)
    }
    const inset = within(menu).getByRole('menuitem', { name: 'Archive' })
    await expect(textStart(inset)).toBeCloseTo(start, 0)
  },
}
