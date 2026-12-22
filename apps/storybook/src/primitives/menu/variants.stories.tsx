import { Menu } from '@tc96/primitives/menu'
import { fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import { ComposedMenu, MenuCanvas } from './menu-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/Menu/Variants',
  component: Menu,
  tags: ['!autodocs'],
  decorators: [MenuCanvas],
  args: { defaultOpen: true, onOpenChange: fn() },
  argTypes: { onOpenChange: { control: false } },
  render: (args) => <ComposedMenu {...args} />,
})

/** For an action that removes or cannot be undone. */
export const ItemDestructive = meta.story({
  render: (args) => <ComposedMenu {...args} destructiveItem />,
})

/** For a link that leads to removing something. */
export const LinkItemDestructive = meta.story({
  render: (args) => (
    <ComposedMenu {...args} linkItem linkVariant="destructive" />
  ),
})

/** For a setting that reads better as on or off than as checked. */
export const CheckboxItemSwitch = meta.story({
  render: (args) => (
    <ComposedMenu {...args} checkboxItems checkboxVariant="switch" />
  ),
})
