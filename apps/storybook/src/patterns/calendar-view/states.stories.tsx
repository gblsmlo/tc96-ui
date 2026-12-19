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
  title: 'Patterns/CalendarView/States',
} satisfies Meta<CalendarStoryArgs>

export default meta

type Story = StoryObj<typeof meta>

/** Skeleton cards stand in for the items; the user waits until the records arrive. */
export const Loading: Story = {
  args: { empty: true, loading: true },
}

/** The items already on screen stay visible; drag, resize and slot selection stay off. */
export const LoadingWithItems: Story = {
  args: { loading: true },
}

/** The month grid shows skeleton chips; the user waits until the records arrive. */
export const LoadingMonth: Story = {
  args: { empty: true, loading: true, mode: 'month' },
}

/** The grid stays on screen with no items; the user can still read the days. */
export const Empty: Story = {
  args: { empty: true },
}
