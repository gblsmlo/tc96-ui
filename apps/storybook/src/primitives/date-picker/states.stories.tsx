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
  sampleDate,
} from './date-picker-fixtures.tsx'

const meta = preview.type<{ args: DatePickerStoryArgs }>().meta({
  title: 'Primitives/DatePicker/States',
  component: Calendar,
  tags: ['!autodocs'],
  decorators: [DatePickerCanvas],
  parameters: { controls: datePickerControls },
  args: { ...datePickerArgs, onOpenChange: fn(), onPick: fn() },
  argTypes: datePickerArgTypes,
  render: (args) => <ComposedDatePicker {...args} />,
})

/** The calendar is showing; the user can pick a day or close it. */
export const Open = meta.story({ args: { defaultOpen: true } })

/** A date is chosen; the user can open the calendar and change it. */
export const Selected = meta.story({ args: { initialDate: sampleDate } })

/** A start and an end are chosen; the user can pick new ones. */
export const RangeSelected = meta.story({
  args: { defaultOpen: true, mode: 'range' },
})

/** Some days cannot be picked; the user still picks any other day. */
export const DisabledDays = meta.story({
  args: { defaultOpen: true, disabled: { before: sampleDate } },
})
