import {
  Tooltip,
  TooltipPopup,
  TooltipProvider,
  TooltipTrigger,
} from '@tc96/primitives/tooltip'
import { fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import {
  ComposedTooltip,
  TooltipRoom,
  type TooltipStoryArgs,
  tooltipArgs,
} from './tooltip-fixtures.tsx'

const meta = preview.type<{ args: TooltipStoryArgs }>().meta({
  title: 'Primitives/Tooltip',
  component: Tooltip,
  subcomponents: { TooltipPopup, TooltipProvider, TooltipTrigger },
  tags: ['autodocs'],
  decorators: [TooltipRoom],
  args: { ...tooltipArgs, onOpenChange: fn() },
  render: (args) => <ComposedTooltip {...args} />,
})

export const Default = meta.story()
