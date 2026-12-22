import {
  Menu,
  MenuCheckboxItem,
  MenuGroup,
  MenuGroupLabel,
  MenuItem,
  MenuLinkItem,
  MenuPopup,
  MenuPortal,
  MenuRadioGroup,
  MenuRadioItem,
  MenuSeparator,
  MenuShortcut,
  MenuSub,
  MenuSubPopup,
  MenuSubTrigger,
  MenuTrigger,
} from '@tc96/primitives/menu'
import { fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import { ComposedMenu } from './menu-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/Menu',
  component: Menu,
  subcomponents: {
    MenuCheckboxItem,
    MenuGroup,
    MenuGroupLabel,
    MenuItem,
    MenuLinkItem,
    MenuPopup,
    MenuPortal,
    MenuRadioGroup,
    MenuRadioItem,
    MenuSeparator,
    MenuShortcut,
    MenuSub,
    MenuSubPopup,
    MenuSubTrigger,
    MenuTrigger,
  },
  tags: ['autodocs'],
  args: { onOpenChange: fn() },
  argTypes: { onOpenChange: { control: false } },
  render: (args) => <ComposedMenu {...args} />,
})

export const Default = meta.story()
