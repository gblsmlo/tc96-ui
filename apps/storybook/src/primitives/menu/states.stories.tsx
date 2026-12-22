import { Menu } from '@tc96/primitives/menu'
import { fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import { ComposedMenu, MenuCanvas } from './menu-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/Menu/States',
  component: Menu,
  tags: ['!autodocs'],
  decorators: [MenuCanvas],
  args: { defaultOpen: true, onOpenChange: fn() },
  argTypes: { onOpenChange: { control: false } },
  render: (args) => <ComposedMenu {...args} />,
})

/** The menu is shown; the user picks an item or presses Escape. */
export const Open = meta.story({})

/** The menu is not available yet; the user cannot open it. */
export const Disabled = meta.story({
  args: { defaultOpen: false, disabled: true },
})

/** The action cannot run now; the item says why and the others work. */
export const DisabledItem = meta.story({
  render: (args) => <ComposedMenu {...args} disabledItem />,
})

/** The setting cannot change now; the others can. */
export const DisabledCheckboxItem = meta.story({
  render: (args) => (
    <ComposedMenu {...args} checkboxItems disabledCheckboxItem />
  ),
})

/** This value cannot be picked now; the others can. */
export const DisabledRadioItem = meta.story({
  render: (args) => <ComposedMenu {...args} disabledRadioItem radioGroup />,
})

/** The submenu cannot be opened now; the other items work. */
export const DisabledSubmenu = meta.story({
  render: (args) => <ComposedMenu {...args} disabledSubmenu submenu />,
})
