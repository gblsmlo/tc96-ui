import type { Meta, StoryObj } from '@storybook/react-vite'
import { CalendarView } from '@tc96/patterns'
import type { ComponentType } from 'react'
import { fn } from 'storybook/test'
import {
  CalendarCanvas,
  type CalendarStoryArgs,
  ComposedCalendar,
  calendarArgs,
} from './calendar-view-fixtures'

const meta = {
  args: {
    ...calendarArgs,
    onDaySelect: fn(),
    onOpen: fn(),
    onRecordReschedule: fn(),
    onSlotSelect: fn(),
  },
  component: CalendarView as ComponentType<CalendarStoryArgs>,
  decorators: [CalendarCanvas],
  render: (args) => <ComposedCalendar {...args} />,
  tags: ['!autodocs'],
  title: 'Patterns/CalendarView/Layouts',
} satisfies Meta<CalendarStoryArgs>

export default meta

type Story = StoryObj<typeof meta>

/** Shows one day column and its all-day strip. */
export const Day: Story = {
  args: { mode: 'day' },
}

/** Shows the weeks of the month, with chips in each day cell. */
export const Month: Story = {
  args: { mode: 'month' },
}

/** Starts the week on Monday instead of Sunday. */
export const WeekStartingMonday: Story = {
  args: { weekStartsOn: 1 },
}

/** Leaves the start time off every timed item. */
export const WithoutTime: Story = {
  args: { time: false },
}

/** Leaves the open control off every item, so a click does not open it. */
export const WithoutOpenTrigger: Story = {
  args: { openTrigger: false },
}
