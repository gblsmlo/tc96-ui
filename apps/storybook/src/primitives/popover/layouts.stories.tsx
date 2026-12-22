import { Popover } from '@tc96/primitives/popover'
import { fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import {
  ComposedPopover,
  type PopoverStoryArgs,
  popoverArgs,
  AnchoredPopover,
  DetachedTriggersPopover,
  PasswordHintPopover,
  PopoverRoom,
} from './popover-fixtures.tsx'

const meta = preview.type<{ args: PopoverStoryArgs }>().meta({
  title: 'Primitives/Popover/Layouts',
  component: Popover,
  tags: ['!autodocs'],
  args: { ...popoverArgs, onOpenChange: fn() },
  render: (args) => <ComposedPopover {...args} />,
})

/** When the content below the trigger must stay in view. */
export const PopupOnTop = meta.story({
  args: { defaultOpen: true, side: 'top' },
  decorators: [PopoverRoom],
})

/** When the trigger sits at the start edge of the page. */
export const PopupOnRight = meta.story({
  args: { defaultOpen: true, side: 'right' },
  decorators: [PopoverRoom],
})

/** When the trigger sits at the end edge of the page. */
export const PopupOnLeft = meta.story({
  args: { defaultOpen: true, side: 'left' },
  decorators: [PopoverRoom],
})

/** When the popup should read from the same start edge as its trigger. */
export const AlignedToStart = meta.story({
  args: { defaultOpen: true, align: 'start' },
  decorators: [PopoverRoom],
})

/** When the trigger sits near the end edge and the popup should grow inwards. */
export const AlignedToEnd = meta.story({
  args: { defaultOpen: true, align: 'end' },
  decorators: [PopoverRoom],
})

/** When the user needs a visible way to close the popup. */
export const WithCloseButton = meta.story({
  args: { defaultOpen: true, closeButton: true },
})

/** When the title alone says enough. */
export const WithoutDescription = meta.story({
  args: { defaultOpen: true, description: '' },
})

/** When the text explains itself; give the popup an accessible name. */
export const WithoutTitle = meta.story({
  args: { defaultOpen: true, title: '' },
})

/** When several triggers share one popup that moves between them. */
export const DetachedTriggers = meta.story({
  render: () => <DetachedTriggersPopover />,
})

/** When the popup should line up with something wider than its trigger. */
export const AnchoredToAnotherElement = meta.story({
  args: { defaultOpen: true },
  decorators: [PopoverRoom],
  render: (args) => <AnchoredPopover {...args} />,
})

/** For a hint about a field, opened from an icon beside it. */
export const HintBesideAField = meta.story({
  render: (args) => <PasswordHintPopover {...args} />,
})
