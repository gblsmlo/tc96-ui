import { Popover } from '@tc96/primitives/popover'
import { fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import {
  ComposedPopover,
  type PopoverStoryArgs,
  popoverArgs,
} from './popover-fixtures.tsx'

const meta = preview.type<{ args: PopoverStoryArgs }>().meta({
  title: 'Primitives/Popover/States',
  component: Popover,
  tags: ['!autodocs'],
  args: { ...popoverArgs, onOpenChange: fn() },
  render: (args) => <ComposedPopover {...args} />,
})

/** The user reads or acts in the popup; the page stays usable. */
export const Open = meta.story({
  args: { defaultOpen: true },
})
