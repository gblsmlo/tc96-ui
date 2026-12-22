import { ContextMenu } from '@tc96/primitives/context-menu'
import { fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import {
  ComposedContextMenu,
  ContextMenuCanvas,
} from './context-menu-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/ContextMenu/States',
  component: ContextMenu,
  tags: ['!autodocs'],
  decorators: [ContextMenuCanvas],
  args: { onOpenChange: fn() },
  argTypes: { onOpenChange: { control: false } },
  render: (args) => <ComposedContextMenu {...args} openOnMount />,
})

/** The menu is shown; the user picks an item or presses Escape. */
export const Open = meta.story({})

/** A right click shows the browser menu; this one does not open. */
export const Disabled = meta.story({
  args: { disabled: true },
  render: (args) => <ComposedContextMenu {...args} />,
})

/** The action cannot run now; the item says why and the others work. */
export const DisabledItem = meta.story({
  render: (args) => <ComposedContextMenu {...args} disabledItem openOnMount />,
})

/** The setting cannot change now; the others can. */
export const DisabledCheckboxItem = meta.story({
  render: (args) => (
    <ComposedContextMenu
      {...args}
      checkboxItems
      disabledCheckboxItem
      openOnMount
    />
  ),
})

/** This value cannot be picked now; the others can. */
export const DisabledRadioItem = meta.story({
  render: (args) => (
    <ComposedContextMenu {...args} disabledRadioItem radioGroup openOnMount />
  ),
})

/** The submenu cannot be opened now; the other items work. */
export const DisabledSubmenu = meta.story({
  render: (args) => (
    <ComposedContextMenu {...args} disabledSubmenu submenu openOnMount />
  ),
})
