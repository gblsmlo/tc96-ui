import { SegmentedControl } from '@tc96/primitives/segmented-control'
import { fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import {
  ComposedSegmentedControl,
  segmentedControlArgs,
  type ValueChangeArgs,
} from './segmented-control-fixtures.tsx'

const meta = preview.type<{ args: ValueChangeArgs }>().meta({
  title: 'Primitives/SegmentedControl/Layouts',
  component: SegmentedControl,
  tags: ['!autodocs'],
  args: { ...segmentedControlArgs, onValueChange: fn() },
  render: (args) => <ComposedSegmentedControl {...args} />,
})

/** When an icon makes each option quicker to recognise. */
export const IconBeforeLabel = meta.story({
  render: (args) => <ComposedSegmentedControl {...args} icon />,
})

/** When space is tight and each icon is well known. */
export const WithoutLabel = meta.story({
  render: (args) => <ComposedSegmentedControl {...args} text={false} />,
})

/** When each option is a page of its own. */
export const NavigationLinks = meta.story({
  render: (args) => <ComposedSegmentedControl {...args} element="link" />,
})

/** When the user may also leave nothing picked. */
export const ToggleButtons = meta.story({
  render: (args) => <ComposedSegmentedControl {...args} element="toggle" />,
})
