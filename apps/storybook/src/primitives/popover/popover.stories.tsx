import {
  Popover,
  PopoverClose,
  PopoverDescription,
  PopoverPopup,
  PopoverTitle,
  PopoverTrigger,
} from '@tc96/primitives/popover'
import { fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import {
  ComposedPopover,
  type PopoverStoryArgs,
  popoverArgs,
} from './popover-fixtures.tsx'

const meta = preview.type<{ args: PopoverStoryArgs }>().meta({
  title: 'Primitives/Popover',
  component: Popover,
  subcomponents: {
    PopoverClose,
    PopoverDescription,
    PopoverPopup,
    PopoverTitle,
    PopoverTrigger,
  },
  tags: ['autodocs'],
  args: { ...popoverArgs, onOpenChange: fn() },
  render: (args) => <ComposedPopover {...args} />,
})

export const Default = meta.story()
