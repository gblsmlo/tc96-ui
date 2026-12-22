import { Drawer } from '@tc96/primitives/drawer'
import { fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import {
  ComposedDrawer,
  type DrawerStoryArgs,
  drawerArgs,
  DetachedTriggerDrawer,
  MenuDrawer,
  NestedDrawer,
  ScrollingPanelDrawer,
  SwipeAreaDrawer,
} from './drawer-fixtures.tsx'

const meta = preview.type<{ args: DrawerStoryArgs }>().meta({
  title: 'Primitives/Drawer/Layouts',
  component: Drawer,
  tags: ['!autodocs'],
  args: { ...drawerArgs, onAction: fn(), onOpenChange: fn() },
  render: (args) => <ComposedDrawer {...args} />,
})

/** For details beside the content, on a wide screen. */
export const PanelOnRight = meta.story({
  args: { defaultOpen: true, position: 'right' },
})

/** For navigation that belongs at the start of the page. */
export const PanelOnLeft = meta.story({
  args: { defaultOpen: true, position: 'left' },
})

/** For a short message that reads above the page. */
export const PanelOnTop = meta.story({
  args: { defaultOpen: true, position: 'top' },
})

/** When swiping is not offered as the only visible cue to dismiss. */
export const WithoutBar = meta.story({
  args: { defaultOpen: true, showBar: false },
})

/** When the user may not know the drawer can be swiped away. */
export const WithCloseButton = meta.story({
  args: { defaultOpen: true, showCloseButton: true },
})

/** When the title alone says what the drawer holds. */
export const WithoutDescription = meta.story({
  args: { defaultOpen: true, description: '' },
})

/** When the header already says all there is to read. */
export const WithoutPanel = meta.story({
  args: { defaultOpen: true, body: '' },
})

/** When the drawer only informs and has nothing to confirm. */
export const WithoutFooter = meta.story({
  args: { defaultOpen: true, footer: false },
})

/** When the content is taller than the screen: only the panel scrolls. */
export const ScrollingPanel = meta.story({
  args: { defaultOpen: true },
  render: (args) => <ScrollingPanelDrawer {...args} />,
})

/** When the drawer should open partway and let the user drag it to full height. */
export const RestingAtSnapPoint = meta.story({
  args: { defaultOpen: true, footer: false, snapPoints: ['300px', 1] },
  render: (args) => <ScrollingPanelDrawer {...args} />,
})

/** When a swipe in from the edge of the screen should open the drawer too. */
export const WithSwipeArea = meta.story({
  render: (args) => <SwipeAreaDrawer {...args} />,
})

/** When a step inside a drawer needs a drawer of its own. */
export const Nested = meta.story({
  args: { defaultOpen: true },
  render: (args) => <NestedDrawer {...args} />,
})

/** When the drawer offers a list of actions and options instead of a form. */
export const Menu = meta.story({
  args: { defaultOpen: true },
  render: (args) => <MenuDrawer {...args} />,
})

/** When icons make the actions quicker to find. */
export const MenuWithIcons = meta.story({
  args: { defaultOpen: true, menuIcons: true },
  render: (args) => <MenuDrawer {...args} />,
})

/** When the button that opens the drawer sits outside the drawer's root. */
export const DetachedTrigger = meta.story({
  render: (args) => <DetachedTriggerDrawer {...args} />,
})
