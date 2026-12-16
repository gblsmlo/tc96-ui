import type { Meta, StoryObj } from '@storybook/react-vite'
import { Calendar } from '@tc96/primitives/calendar'
import type { ComponentProps } from 'react'
import {
  AppointmentPicker,
  ComposedCalendar,
  FieldDatePicker,
  PickerCanvas,
  PopoverRangeCalendar,
  PresetsCalendar,
} from './calendar-fixtures.tsx'

type CalendarLayoutArgs = ComponentProps<typeof Calendar> & {
  defaultOpen?: boolean
}

const meta = {
  title: 'Primitives/Calendar/Layouts',
  component: Calendar,
  tags: ['!autodocs'],
  render: ({ defaultOpen: _defaultOpen, ...args }) => (
    <ComposedCalendar {...args} />
  ),
} satisfies Meta<CalendarLayoutArgs>

export default meta

type Story = StoryObj<typeof meta>

/** When the user may jump far in time, by month and by year. */
export const MonthAndYearDropdowns: Story = {
  args: { captionLayout: 'dropdown' },
}

/** When the user moves between months of the same year. */
export const MonthDropdown: Story = {
  args: { captionLayout: 'dropdown-months' },
}

/** When the user jumps between years and keeps the month. */
export const YearDropdown: Story = {
  args: { captionLayout: 'dropdown-years' },
}

/** When days of the neighbouring months would distract from the month shown. */
export const WithoutOutsideDays: Story = {
  args: { showOutsideDays: false },
}

/** When the user compares or picks days across two months. */
export const TwoMonthsSideBySide: Story = {
  args: { numberOfMonths: 2 },
}

/** When the user plans by week number. */
export const WithWeekNumbers: Story = {
  args: { showWeekNumber: true },
}

/** When most picks are a common date the user should reach in one click. */
export const PresetsBeforeMonth: Story = {
  render: () => <PresetsCalendar />,
}

/** When the calendar should take no room until the user opens it. */
export const InPopover: Story = {
  args: { defaultOpen: true },
  decorators: [PickerCanvas],
  render: ({ defaultOpen }) => (
    <PopoverRangeCalendar defaultOpen={defaultOpen} />
  ),
}

/** When the user picks a day and then a time on it. */
export const TimeSlotsAfterMonth: Story = {
  render: () => <AppointmentPicker />,
}

/** When the date is one field of a form, with its label. */
export const InField: Story = {
  args: { defaultOpen: true },
  decorators: [PickerCanvas],
  render: ({ defaultOpen }) => <FieldDatePicker defaultOpen={defaultOpen} />,
}
