import {
  CalendarItemSkeleton,
  CalendarView,
  EventChip,
  EventChipOpenTrigger,
  EventChipTime,
  EventChipTitle,
} from '@tc96/patterns'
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
  subcomponents: {
    CalendarItemSkeleton,
    EventChip,
    EventChipOpenTrigger,
    EventChipTime,
    EventChipTitle,
  },
  tags: ['autodocs'],
  title: 'Patterns/CalendarView',
})

export const Default = meta.story()
