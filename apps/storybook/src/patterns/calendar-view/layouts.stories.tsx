import { CalendarView } from '@tc96/patterns'
import { fn } from 'storybook/test'
import {
  CalendarCanvas,
  type CalendarStoryArgs,
  ComposedCalendar,
  calendarArgs,
} from './calendar-view-fixtures'
import preview from '../../../.storybook/preview'
import { metaComponent } from '../../test-utils/meta-component'

const meta = preview.type<{ args: CalendarStoryArgs }>().meta({
  args: {
    ...calendarArgs,
    onDaySelect: fn(),
    onOpen: fn(),
    onRecordReschedule: fn(),
    onSlotSelect: fn(),
  },
  component: metaComponent<CalendarStoryArgs>(CalendarView),
  decorators: [CalendarCanvas],
  render: (args) => <ComposedCalendar {...args} />,
  tags: ['!autodocs'],
  title: 'Patterns/CalendarView/Layouts',
})

/** For the hours of one day, in a single column. */
export const Day = meta.story({
  args: { mode: 'day' },
})

/** For the whole month, with the items as chips in each day. */
export const Month = meta.story({
  args: { mode: 'month' },
})

/** Places Monday first and Sunday last. */
export const WeekFromMonday = meta.story({
  args: { weekStartsOn: 1 },
})
