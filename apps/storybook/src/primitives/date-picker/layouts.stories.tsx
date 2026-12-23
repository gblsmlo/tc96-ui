import { Calendar } from '@tc96/primitives/calendar'
import { fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import {
  ComposedDatePicker,
  datePickerArgs,
  datePickerArgTypes,
  DatePickerCanvas,
  datePickerControls,
  type DatePickerStoryArgs,
  FieldDatePicker,
  InputDatePicker,
} from './date-picker-fixtures.tsx'

const meta = preview.type<{ args: DatePickerStoryArgs }>().meta({
  title: 'Primitives/DatePicker/Layouts',
  component: Calendar,
  tags: ['!autodocs'],
  decorators: [DatePickerCanvas],
  parameters: { controls: datePickerControls },
  args: { ...datePickerArgs, onOpenChange: fn(), onPick: fn() },
  argTypes: datePickerArgTypes,
  render: (args) => <ComposedDatePicker {...args} />,
})

/** When the text alone already says the button holds a date. */
export const WithoutIcon = meta.story({ args: { icon: false } })

/** When most picks are a common date the user should reach in one click. */
export const PresetsBeforeMonth = meta.story({
  args: { defaultOpen: true, presets: true },
})

/** When the user may also type the date. */
export const TriggerInsideInput = meta.story({
  args: { defaultOpen: true },
  render: (args) => <InputDatePicker {...args} />,
})

/** When the date is one field of a form, with its label and a hint. */
export const InField = meta.story({
  render: (args) => <FieldDatePicker {...args} />,
})

/** When the user may jump far in time, by month and by year. */
export const MonthAndYearDropdowns = meta.story({
  args: { captionLayout: 'dropdown', defaultOpen: true },
})

/** When the user moves between months of the same year. */
export const MonthDropdown = meta.story({
  args: { captionLayout: 'dropdown-months', defaultOpen: true },
})

/** When the user jumps between years and keeps the month. */
export const YearDropdown = meta.story({
  args: { captionLayout: 'dropdown-years', defaultOpen: true },
})

/** When the user compares or picks days across two months. */
export const TwoMonthsSideBySide = meta.story({
  args: { defaultOpen: true, numberOfMonths: 2 },
})
