import { Tooltip } from '@tc96/primitives/tooltip'
import { fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import {
  ComposedTooltip,
  TooltipRoom,
  type TooltipStoryArgs,
  tooltipArgs,
  AnchoredTooltip,
  GroupedTooltips,
  SharedTooltip,
} from './tooltip-fixtures.tsx'

const meta = preview.type<{ args: TooltipStoryArgs }>().meta({
  title: 'Primitives/Tooltip/Layouts',
  component: Tooltip,
  tags: ['!autodocs'],
  decorators: [TooltipRoom],
  args: { ...tooltipArgs, onOpenChange: fn() },
  render: (args) => <ComposedTooltip {...args} />,
})

/** When the trigger sits at the top edge of the page. */
export const PopupOnBottom = meta.story({
  args: { defaultOpen: true, side: 'bottom' },
})

/** When the triggers are stacked at the start edge of the page. */
export const PopupOnRight = meta.story({
  args: { defaultOpen: true, side: 'right' },
})

/** When the triggers are stacked at the end edge of the page. */
export const PopupOnLeft = meta.story({
  args: { defaultOpen: true, side: 'left' },
})

/** When the hint should read from the same start edge as its trigger. */
export const AlignedToStart = meta.story({
  args: { defaultOpen: true, align: 'start' },
})

/** When the trigger sits near the end edge and the hint should grow inwards. */
export const AlignedToEnd = meta.story({
  args: { defaultOpen: true, align: 'end' },
})

/** When the hint should line up with something wider than its trigger. */
export const AnchoredToAnotherElement = meta.story({
  args: { defaultOpen: true },
  render: (args) => <AnchoredTooltip {...args} />,
})

/** When space is tight; the trigger needs its own accessible name. */
export const WithoutLabel = meta.story({
  args: { defaultOpen: true, iconOnly: true },
})

/** When the action also has a keyboard shortcut. */
export const WithShortcut = meta.story({
  args: { defaultOpen: true, shortcut: true },
})

/** When neighbouring triggers should open their hints without waiting again. */
export const Grouped = meta.story({
  render: (args) => <GroupedTooltips {...args} />,
})

/** When several triggers share one popup that moves between them. */
export const SharedPopup = meta.story({
  render: (args) => <SharedTooltip {...args} />,
})
