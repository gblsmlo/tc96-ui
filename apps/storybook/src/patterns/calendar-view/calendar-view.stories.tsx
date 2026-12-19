import type { Meta, StoryObj } from '@storybook/react-vite'
import { CalendarItemSkeleton, CalendarView } from '@tc96/patterns'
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
  subcomponents: {
    CalendarItemSkeleton,
  },
  tags: ['autodocs'],
  title: 'Patterns/CalendarView',
} satisfies Meta<CalendarStoryArgs>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}
