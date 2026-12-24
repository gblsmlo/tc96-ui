import { ScheduleProperty } from '@tc96/patterns'
import preview from '../../../../../.storybook/preview'
import { metaComponent } from '../../../../test-utils/meta-component'
import {
  scheduleArgs,
  scheduleArgTypes,
  ScheduleCanvas,
  type ScheduleControls,
  ComposedSchedule,
} from './schedule-fixtures'

const meta = preview.type<{ args: ScheduleControls }>().meta({
  args: scheduleArgs,
  argTypes: scheduleArgTypes,
  component: metaComponent<ScheduleControls>(ScheduleProperty),
  decorators: [ScheduleCanvas],
  render: (args) => <ComposedSchedule {...args} />,
  tags: ['!autodocs'],
  title: 'Patterns/Properties/ScheduleProperty/Variants',
})

/** The value with no fill, for a table cell or a list of details. */
export const Plain = meta.story({ args: { variant: 'plain' } })
