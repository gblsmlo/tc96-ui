import { ContextMenu } from '@tc96/primitives/context-menu'
import { fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import {
  ComposedContextMenu,
  ContextMenuCanvas,
} from './context-menu-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/ContextMenu/Variants',
  component: ContextMenu,
  tags: ['!autodocs'],
  decorators: [ContextMenuCanvas],
  args: { onOpenChange: fn() },
  argTypes: { onOpenChange: { control: false } },
  render: (args) => <ComposedContextMenu {...args} openOnMount />,
})

/** For an action that removes or cannot be undone. */
export const ItemDestructive = meta.story({
  render: (args) => (
    <ComposedContextMenu {...args} destructiveItem openOnMount />
  ),
})

/** For a link that leads to removing something. */
export const LinkItemDestructive = meta.story({
  render: (args) => (
    <ComposedContextMenu
      {...args}
      linkItem
      linkVariant="destructive"
      openOnMount
    />
  ),
})

/** For a setting that reads better as on or off than as checked. */
export const CheckboxItemSwitch = meta.story({
  render: (args) => (
    <ComposedContextMenu
      {...args}
      checkboxItems
      checkboxVariant="switch"
      openOnMount
    />
  ),
})
