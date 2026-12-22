import { Calendar } from '@tc96/primitives/calendar'
import { Popover, PopoverPopup, PopoverTrigger } from '@tc96/primitives/popover'
import { fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import {
  ComposedDatePicker,
  datePickerArgs,
  DatePickerCanvas,
  type DatePickerStoryArgs,
} from './date-picker-fixtures.tsx'

const meta = preview.type<{ args: DatePickerStoryArgs }>().meta({
  title: 'Primitives/DatePicker',
  component: Calendar,
  subcomponents: { Popover, PopoverPopup, PopoverTrigger },
  tags: ['autodocs'],
  decorators: [DatePickerCanvas],
  args: { ...datePickerArgs, onOpenChange: fn(), onPick: fn() },
  render: (args) => <ComposedDatePicker {...args} />,
})

export const Default = meta.story({})
