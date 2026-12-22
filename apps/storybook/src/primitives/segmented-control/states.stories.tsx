import { SegmentedControl } from '@tc96/primitives/segmented-control'
import { fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import {
  ComposedSegmentedControl,
  segmentedControlArgs,
  type ValueChangeArgs,
} from './segmented-control-fixtures.tsx'

const meta = preview.type<{ args: ValueChangeArgs }>().meta({
  title: 'Primitives/SegmentedControl/States',
  component: SegmentedControl,
  tags: ['!autodocs'],
  args: { ...segmentedControlArgs, onValueChange: fn() },
  render: (args) => <ComposedSegmentedControl {...args} />,
})

/** Nothing is picked yet; the user picks any option. */
export const NothingSelected = meta.story({
  render: (args) => <ComposedSegmentedControl {...args} value="none" />,
})

/** One option is not available; the user can still pick the others. */
export const DisabledItem = meta.story({
  render: (args) => <ComposedSegmentedControl {...args} disabledItem />,
})
