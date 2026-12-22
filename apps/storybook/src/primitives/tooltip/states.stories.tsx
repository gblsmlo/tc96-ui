import { Tooltip } from '@tc96/primitives/tooltip'
import { fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import {
  ComposedTooltip,
  TooltipRoom,
  type TooltipStoryArgs,
  tooltipArgs,
} from './tooltip-fixtures.tsx'

const meta = preview.type<{ args: TooltipStoryArgs }>().meta({
  title: 'Primitives/Tooltip/States',
  component: Tooltip,
  tags: ['!autodocs'],
  decorators: [TooltipRoom],
  args: { ...tooltipArgs, onOpenChange: fn() },
  render: (args) => <ComposedTooltip {...args} />,
})

/** The user reads the hint; the trigger stays usable. */
export const Open = meta.story({
  args: { defaultOpen: true },
})

/** No hint appears; the user can still press the trigger. */
export const Disabled = meta.story({
  args: { disabled: true },
})
