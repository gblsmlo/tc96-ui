import {
  SegmentedControl,
  SegmentedControlItem,
} from '@tc96/primitives/segmented-control'
import { fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import {
  ComposedSegmentedControl,
  segmentedControlArgs,
  type ValueChangeArgs,
} from './segmented-control-fixtures.tsx'

const meta = preview.type<{ args: ValueChangeArgs }>().meta({
  title: 'Primitives/SegmentedControl',
  component: SegmentedControl,
  subcomponents: { SegmentedControlItem },
  tags: ['autodocs'],
  args: { ...segmentedControlArgs, onValueChange: fn() },
  render: (args) => <ComposedSegmentedControl {...args} />,
})

export const Default = meta.story()
