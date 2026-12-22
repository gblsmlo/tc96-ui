import { Calendar } from '@tc96/primitives/calendar'
import type { ComponentProps } from 'react'
import preview from '../../../.storybook/preview'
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

const meta = preview.type<{ args: CalendarLayoutArgs }>().meta({
  title: 'Primitives/Calendar/Layouts',
  component: Calendar,
  tags: ['!autodocs'],
  render: ({ defaultOpen: _defaultOpen, ...args }) => (
    <ComposedCalendar {...args} />
  ),
})

/** When the user may jump far in time, by month and by year. */
export const MonthAndYearDropdowns = meta.story({
  args: { captionLayout: 'dropdown' },
})

/** When the user moves between months of the same year. */
export const MonthDropdown = meta.story({
  args: { captionLayout: 'dropdown-months' },
})

/** When the user jumps between years and keeps the month. */
export const YearDropdown = meta.story({
  args: { captionLayout: 'dropdown-years' },
})

/** When days of the neighbouring months would distract from the month shown. */
export const WithoutOutsideDays = meta.story({
  args: { showOutsideDays: false },
})

/** When the user compares or picks days across two months. */
export const TwoMonthsSideBySide = meta.story({
  args: { numberOfMonths: 2 },
})

/** When the user plans by week number. */
export const WithWeekNumbers = meta.story({
  args: { showWeekNumber: true },
})

/** When most picks are a common date the user should reach in one click. */
export const PresetsBeforeMonth = meta.story({
  render: () => <PresetsCalendar />,
})

/** When the calendar should take no room until the user opens it. */
export const InPopover = meta.story({
  args: { defaultOpen: true },
  decorators: [PickerCanvas],
  render: ({ defaultOpen }) => (
    <PopoverRangeCalendar defaultOpen={defaultOpen} />
  ),
})

/** When the user picks a day and then a time on it. */
export const TimeSlotsAfterMonth = meta.story({
  render: () => <AppointmentPicker />,
})

/** When the date is one field of a form, with its label. */
export const InField = meta.story({
  args: { defaultOpen: true },
  decorators: [PickerCanvas],
  render: ({ defaultOpen }) => <FieldDatePicker defaultOpen={defaultOpen} />,
})
