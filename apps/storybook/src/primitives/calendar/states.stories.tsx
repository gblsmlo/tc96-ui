import { addDays } from '@tc96/core/helpers/date'
import { Calendar } from '@tc96/primitives/calendar'
import preview from '../../../.storybook/preview'
import { ComposedCalendar, calendarToday } from './calendar-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/Calendar/States',
  component: Calendar,
  tags: ['!autodocs'],
  render: (args) => <ComposedCalendar {...args} />,
})

/** The user can add or remove days; each click toggles one day. */
export const SeveralDaysSelected = meta.story({
  args: { mode: 'multiple' },
})

/** The user can pick a new start and end to change the range. */
export const RangeSelected = meta.story({
  args: { mode: 'range' },
})

/** Past days stay visible, but the user can no longer pick them. */
export const DisabledDays = meta.story({
  args: { disabled: { before: addDays(calendarToday, -3) } },
})
