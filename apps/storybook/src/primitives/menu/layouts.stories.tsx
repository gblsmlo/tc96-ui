import { Menu } from '@tc96/primitives/menu'
import { fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import {
  ComposedMenu,
  EveryKindBody,
  HeaderOverGroupsBody,
  LabelledGroupsBody,
  MenuCanvas,
  RadioGroupInSubmenuBody,
  TwoLineItemsBody,
  TwoLineRadioItemsBody,
} from './menu-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/Menu/Layouts',
  component: Menu,
  tags: ['!autodocs'],
  decorators: [MenuCanvas],
  args: { defaultOpen: true, onOpenChange: fn() },
  argTypes: { onOpenChange: { control: false } },
  render: (args) => <ComposedMenu {...args} />,
})

/** For actions on a row or a card, where a text button takes too much room. */
export const IconTrigger = meta.story({
  args: { defaultOpen: false },
  render: (args) => <ComposedMenu {...args} align="end" iconTrigger />,
})

/** When the trigger sits at the bottom of the screen. */
export const PopupOnTop = meta.story({
  render: (args) => <ComposedMenu {...args} side="top" />,
})

/** When there is room only to the left, whatever the reading direction. */
export const PopupOnLeft = meta.story({
  render: (args) => <ComposedMenu {...args} side="left" />,
})

/** When there is room only to the right, whatever the reading direction. */
export const PopupOnRight = meta.story({
  render: (args) => <ComposedMenu {...args} side="right" />,
})

/** When the menu should open before the trigger in the reading direction. */
export const PopupOnInlineStart = meta.story({
  render: (args) => <ComposedMenu {...args} side="inline-start" />,
})

/** When the trigger sits in a side rail and the menu opens beside it. */
export const PopupOnInlineEnd = meta.story({
  render: (args) => <ComposedMenu {...args} side="inline-end" />,
})

/** When the trigger sits near the start edge of its container. */
export const PopupAlignedToStart = meta.story({
  render: (args) => <ComposedMenu {...args} align="start" />,
})

/** When the trigger sits near the end edge of its container. */
export const PopupAlignedToEnd = meta.story({
  render: (args) => <ComposedMenu {...args} align="end" />,
})

/** When one set of actions needs a name. */
export const LabelOverItems = meta.story({
  render: (args) => <ComposedMenu {...args} label="Actions" />,
})

/** When the label should line up with the labels after icons. */
export const InsetGroupLabel = meta.story({
  render: (args) => <ComposedMenu {...args} insetLabel label="Actions" />,
})

/** When an item has no icon among items that have one. */
export const InsetItem = meta.story({
  render: (args) => <ComposedMenu {...args} inset />,
})

/** When the actions also have key combinations. */
export const ShortcutsAfterLabels = meta.story({
  render: (args) => <ComposedMenu {...args} shortcuts />,
})

/** When the menu also turns panels on and off. */
export const CheckboxItemsAfterActions = meta.story({
  render: (args) => <ComposedMenu {...args} checkboxItems />,
})

/** When the menu also picks one value of a setting. */
export const RadioItemsAfterActions = meta.story({
  render: (args) => <ComposedMenu {...args} radioGroup />,
})

/** When one entry goes to another page. */
export const LinkItemAfterActions = meta.story({
  render: (args) => <ComposedMenu {...args} linkItem />,
})

/** When a few related actions would make the menu too long. */
export const SubmenuAmongActions = meta.story({
  render: (args) => <ComposedMenu {...args} submenu />,
})

/** When actions, links, submenus and choices share one menu. */
export const EveryKindOfItem = meta.story({
  render: (args) => <ComposedMenu {...args} body={<EveryKindBody />} />,
})

/** When a menu has more than one kind of action. */
export const LabelledGroups = meta.story({
  render: (args) => <ComposedMenu {...args} body={<LabelledGroupsBody />} />,
})

/** When the menu is about one record or one person. */
export const HeaderOverGroups = meta.story({
  render: (args) => (
    <ComposedMenu {...args} align="start" body={<HeaderOverGroupsBody />} />
  ),
})

/** When each entry of a short feed needs a second line. */
export const TwoLineItems = meta.story({
  render: (args) => (
    <ComposedMenu {...args} align="start" body={<TwoLineItemsBody />} />
  ),
})

/** When picking one option needs a word of explanation. */
export const TwoLineRadioItems = meta.story({
  render: (args) => (
    <ComposedMenu {...args} align="start" body={<TwoLineRadioItemsBody />} />
  ),
})

/** When a setting sits among actions and should not take their room. */
export const RadioGroupInSubmenu = meta.story({
  render: (args) => (
    <ComposedMenu {...args} align="start" body={<RadioGroupInSubmenuBody />} />
  ),
})

/** When a link has no icon among items that have one. */
export const InsetLinkItem = meta.story({
  render: (args) => <ComposedMenu {...args} insetLinkItem linkItem />,
})

/** When a submenu entry has no icon among items that have one. */
export const InsetSubTrigger = meta.story({
  render: (args) => <ComposedMenu {...args} insetSubTrigger submenu />,
})
