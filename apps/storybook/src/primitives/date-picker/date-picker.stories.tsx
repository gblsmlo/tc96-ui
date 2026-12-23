import { Calendar } from '@tc96/primitives/calendar'
import { Popover, PopoverPopup, PopoverTrigger } from '@tc96/primitives/popover'
import { fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import {
  ComposedDatePicker,
  datePickerArgs,
  datePickerArgTypes,
  DatePickerCanvas,
  datePickerControls,
  type DatePickerStoryArgs,
} from './date-picker-fixtures.tsx'

const meta = preview.type<{ args: DatePickerStoryArgs }>().meta({
  title: 'Primitives/DatePicker',
  component: Calendar,
  subcomponents: { Popover, PopoverPopup, PopoverTrigger },
  tags: ['autodocs'],
  decorators: [DatePickerCanvas],
  parameters: {
    controls: datePickerControls,
    docs: {
      description: {
        component:
          'A button that shows a date or a range and opens a calendar to change it. There is no `date-picker` module to import: compose `Popover`, `Button` and `Calendar`, and keep the value in your own state. Name the popup with `aria-label`. For a calendar that stays visible, use Calendar.',
      },
    },
  },
  args: { ...datePickerArgs, onOpenChange: fn(), onPick: fn() },
  argTypes: datePickerArgTypes,
  render: (args) => <ComposedDatePicker {...args} />,
})

export const Default = meta.story({})
