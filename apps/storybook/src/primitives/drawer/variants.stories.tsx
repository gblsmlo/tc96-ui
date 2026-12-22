import { Drawer } from '@tc96/primitives/drawer'
import { fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import {
  ComposedDrawer,
  type DrawerStoryArgs,
  drawerArgs,
  MenuDrawer,
  ScrollingPanelDrawer,
} from './drawer-fixtures.tsx'

const meta = preview.type<{ args: DrawerStoryArgs }>().meta({
  title: 'Primitives/Drawer/Variants',
  component: Drawer,
  tags: ['!autodocs'],
  args: { ...drawerArgs, onAction: fn(), onOpenChange: fn() },
  render: (args) => <ComposedDrawer {...args} />,
})

/** When the drawer should meet the page with square corners. */
export const Straight = meta.story({
  args: { defaultOpen: true, variant: 'straight' },
})

/** When the drawer should float over the page rather than join its edge. */
export const Inset = meta.story({
  args: { defaultOpen: true, variant: 'inset' },
})

/** When the actions should sit on the popup background, with no band. */
export const FooterBare = meta.story({
  args: { defaultOpen: true, footerVariant: 'bare' },
})

/** When the faded edges would hide text the user has to read. */
export const PanelWithoutScrollFade = meta.story({
  args: { defaultOpen: true, scrollFade: false },
  render: (args) => <ScrollingPanelDrawer {...args} />,
})

/** For an option that reads as a setting turned on or off. */
export const MenuCheckboxItemSwitch = meta.story({
  args: { defaultOpen: true, checkboxVariant: 'switch' },
  render: (args) => <MenuDrawer {...args} />,
})

/** For a row that removes something. */
export const MenuItemDestructive = meta.story({
  args: { defaultOpen: true, deleteVariant: 'destructive' },
  render: (args) => <MenuDrawer {...args} />,
})
