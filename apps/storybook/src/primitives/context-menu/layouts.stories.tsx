import { ContextMenu } from '@tc96/primitives/context-menu'
import { fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import {
  ComposedContextMenu,
  ContextMenuCanvas,
} from './context-menu-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/ContextMenu/Layouts',
  component: ContextMenu,
  tags: ['!autodocs'],
  decorators: [ContextMenuCanvas],
  args: { onOpenChange: fn() },
  argTypes: { onOpenChange: { control: false } },
  render: (args) => <ComposedContextMenu {...args} openOnMount />,
})

/** When the area sits at the bottom of the screen. */
export const PopupOnTop = meta.story({
  render: (args) => <ComposedContextMenu {...args} side="top" openOnMount />,
})

/** When there is room only to the left, whatever the reading direction. */
export const PopupOnLeft = meta.story({
  render: (args) => <ComposedContextMenu {...args} side="left" openOnMount />,
})

/** When there is room only to the right, whatever the reading direction. */
export const PopupOnRight = meta.story({
  render: (args) => <ComposedContextMenu {...args} side="right" openOnMount />,
})

/** When the menu should open before the pointer in the reading direction. */
export const PopupOnInlineStart = meta.story({
  render: (args) => (
    <ComposedContextMenu {...args} side="inline-start" openOnMount />
  ),
})

/** When the menu should open after the pointer in the reading direction. */
export const PopupOnInlineEnd = meta.story({
  render: (args) => (
    <ComposedContextMenu {...args} side="inline-end" openOnMount />
  ),
})

/** When the menu should grow forward from the pointer. */
export const PopupAlignedToStart = meta.story({
  render: (args) => <ComposedContextMenu {...args} align="start" openOnMount />,
})

/** When the menu should grow back from the pointer. */
export const PopupAlignedToEnd = meta.story({
  render: (args) => <ComposedContextMenu {...args} align="end" openOnMount />,
})

/** When one set of actions needs a name. */
export const LabelOverItems = meta.story({
  render: (args) => (
    <ComposedContextMenu {...args} label="Actions" openOnMount />
  ),
})

/** When the label should line up with the labels after icons. */
export const InsetGroupLabel = meta.story({
  render: (args) => (
    <ComposedContextMenu {...args} insetLabel label="Actions" openOnMount />
  ),
})

/** When an item has no icon among items that have one. */
export const InsetItem = meta.story({
  render: (args) => <ComposedContextMenu {...args} inset openOnMount />,
})

/** When no icon makes an action quicker to find. */
export const WithoutIcons = meta.story({
  render: (args) => <ComposedContextMenu {...args} icons={false} openOnMount />,
})

/** When the actions also have key combinations. */
export const ShortcutsAfterLabels = meta.story({
  render: (args) => <ComposedContextMenu {...args} shortcuts openOnMount />,
})

/** When the menu also turns panels on and off. */
export const CheckboxItemsAfterActions = meta.story({
  render: (args) => <ComposedContextMenu {...args} checkboxItems openOnMount />,
})

/** When the menu also picks one value of a setting. */
export const RadioItemsAfterActions = meta.story({
  render: (args) => <ComposedContextMenu {...args} radioGroup openOnMount />,
})

/** When one entry goes to another page. */
export const LinkItemAfterActions = meta.story({
  render: (args) => <ComposedContextMenu {...args} linkItem openOnMount />,
})

/** When a few related actions would make the menu too long. */
export const SubmenuAmongActions = meta.story({
  render: (args) => <ComposedContextMenu {...args} submenu openOnMount />,
})

/** When a link has no icon among items that have one. */
export const InsetLinkItem = meta.story({
  render: (args) => (
    <ComposedContextMenu {...args} insetLinkItem linkItem openOnMount />
  ),
})

/** When a submenu entry has no icon among items that have one. */
export const InsetSubTrigger = meta.story({
  render: (args) => (
    <ComposedContextMenu {...args} insetSubTrigger submenu openOnMount />
  ),
})

/** When an on or off setting is quicker to find by its icon. */
export const IconOnSwitchItem = meta.story({
  render: (args) => (
    <ComposedContextMenu
      {...args}
      checkboxIcons
      checkboxItems
      checkboxVariant="switch"
      openOnMount
    />
  ),
})
