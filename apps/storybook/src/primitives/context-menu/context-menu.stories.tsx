import {
  ContextMenu,
  ContextMenuCheckboxItem,
  ContextMenuGroup,
  ContextMenuGroupLabel,
  ContextMenuItem,
  ContextMenuLinkItem,
  ContextMenuPopup,
  ContextMenuPortal,
  ContextMenuRadioGroup,
  ContextMenuRadioItem,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuSub,
  ContextMenuSubPopup,
  ContextMenuSubTrigger,
  ContextMenuTrigger,
} from '@tc96/primitives/context-menu'
import { fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import { ComposedContextMenu } from './context-menu-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/ContextMenu',
  component: ContextMenu,
  subcomponents: {
    ContextMenuCheckboxItem,
    ContextMenuGroup,
    ContextMenuGroupLabel,
    ContextMenuItem,
    ContextMenuLinkItem,
    ContextMenuPopup,
    ContextMenuPortal,
    ContextMenuRadioGroup,
    ContextMenuRadioItem,
    ContextMenuSeparator,
    ContextMenuShortcut,
    ContextMenuSub,
    ContextMenuSubPopup,
    ContextMenuSubTrigger,
    ContextMenuTrigger,
  },
  tags: ['autodocs'],
  args: { onOpenChange: fn() },
  argTypes: { onOpenChange: { control: false } },
  render: (args) => <ComposedContextMenu {...args} />,
})

export const Default = meta.story()
