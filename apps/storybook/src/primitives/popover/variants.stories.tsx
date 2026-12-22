import { Popover } from '@tc96/primitives/popover'
import { fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import {
  ComposedPopover,
  type PopoverStoryArgs,
  popoverArgs,
} from './popover-fixtures.tsx'

const meta = preview.type<{ args: PopoverStoryArgs }>().meta({
  title: 'Primitives/Popover/Variants',
  component: Popover,
  tags: ['!autodocs'],
  args: { ...popoverArgs, onOpenChange: fn() },
  render: (args) => <ComposedPopover {...args} />,
})

/** For a few words of help, at the size of a tooltip. */
export const Compact = meta.story({
  args: { defaultOpen: true, tooltipStyle: true },
})
