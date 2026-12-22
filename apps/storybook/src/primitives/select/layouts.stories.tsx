import { Select } from '@tc96/primitives/select'
import { fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import {
  ComposedSelect,
  FieldSelect,
  GroupedSelect,
  SelectCanvas,
  type SelectStoryArgs,
  selectArgs,
} from './select-fixtures.tsx'

const meta = preview.type<{ args: SelectStoryArgs }>().meta({
  title: 'Primitives/Select/Layouts',
  component: Select,
  tags: ['!autodocs'],
  decorators: [SelectCanvas],
  args: { ...selectArgs, onOpenChange: fn(), onValueChange: fn() },
  render: (args) => <ComposedSelect {...args} />,
})

/** When the surroundings already say what is being chosen. */
export const WithoutLabel = meta.story({ args: { hideLabel: true } })

/** When an icon makes the kind of choice quicker to recognise. */
export const IconBeforeValue = meta.story({ args: { icon: true } })

/** When the options fall into named sets the user scans by heading. */
export const GroupedOptions = meta.story({
  args: { defaultOpen: true },
  render: (args) => <GroupedSelect {...args} />,
})

/** When the select sits in a form with a visible label and a hint. */
export const InField = meta.story({
  render: (args) => <FieldSelect {...args} />,
})

/** When the current choice should stay under the pointer as the list opens. */
export const SelectedOptionOverTrigger = meta.story({
  args: { alignItemWithTrigger: true, defaultOpen: true, defaultValue: 'vite' },
})

/** When the select sits at the bottom of the screen. */
export const PopupOnTop = meta.story({
  args: { defaultOpen: true, side: 'top' },
})

/** When the content under the select must stay readable and there is room after it. */
export const PopupOnRight = meta.story({
  args: { defaultOpen: true, side: 'right' },
})

/** When the content under the select must stay readable and there is room before it. */
export const PopupOnLeft = meta.story({
  args: { defaultOpen: true, side: 'left' },
})

/** When the list should be centered on the trigger. */
export const PopupAlignedToCenter = meta.story({
  args: { align: 'center', defaultOpen: true },
})

/** When the select sits against the end edge of its container. */
export const PopupAlignedToEnd = meta.story({
  args: { align: 'end', defaultOpen: true },
})
