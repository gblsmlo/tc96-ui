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
  title: 'Patterns/CalendarView/Variants',
})

/** For an item that went well, such as a confirmed meeting. */
export const ItemSuccess = meta.story({ args: { tone: 'success' } })

/** For an item that needs attention soon. */
export const ItemWarning = meta.story({ args: { tone: 'warning' } })

/** For an item that is late or was refused. */
export const ItemDestructive = meta.story({ args: { tone: 'destructive' } })

/** For an item already done, which stays on the calendar. */
export const ItemCompleted = meta.story({ args: { completed: true } })
