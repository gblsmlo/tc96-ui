import { Drawer } from '@tc96/primitives/drawer'
import { fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import {
  ComposedDrawer,
  type DrawerStoryArgs,
  drawerArgs,
  MenuDrawer,
} from './drawer-fixtures.tsx'

const meta = preview.type<{ args: DrawerStoryArgs }>().meta({
  title: 'Primitives/Drawer/States',
  component: Drawer,
  tags: ['!autodocs'],
  args: { ...drawerArgs, onAction: fn(), onOpenChange: fn() },
  render: (args) => <ComposedDrawer {...args} />,
})

/** The user works in the drawer or dismisses it: the page behind is inert. */
export const Open = meta.story({
  args: { defaultOpen: true },
})

/** The action is not available; the user cannot focus or press it. */
export const DisabledMenuItem = meta.story({
  args: { defaultOpen: true, disabledRow: 'item' },
  render: (args) => <MenuDrawer {...args} />,
})

/** The option keeps its value; the user cannot change it. */
export const DisabledMenuCheckboxItem = meta.story({
  args: { defaultOpen: true, disabledRow: 'checkbox' },
  render: (args) => <MenuDrawer {...args} />,
})

/** The choice is not available; the user keeps the other one. */
export const DisabledMenuRadioItem = meta.story({
  args: { defaultOpen: true, disabledRow: 'radio' },
  render: (args) => <MenuDrawer {...args} />,
})
