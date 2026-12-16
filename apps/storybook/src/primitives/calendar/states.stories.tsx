import type { Meta, StoryObj } from '@storybook/react-vite'
import { addDays } from '@tc96/core/helpers/date'
import { Calendar } from '@tc96/primitives/calendar'
import { ComposedCalendar, calendarToday } from './calendar-fixtures.tsx'

const meta = {
  title: 'Primitives/Calendar/States',
  component: Calendar,
  tags: ['!autodocs'],
  render: (args) => <ComposedCalendar {...args} />,
} satisfies Meta<typeof Calendar>

export default meta

type Story = StoryObj<typeof meta>

/** The user can add or remove days; each click toggles one day. */
export const SeveralDaysSelected: Story = {
  args: { mode: 'multiple' },
}

/** The user can pick a new start and end to change the range. */
export const RangeSelected: Story = {
  args: { mode: 'range' },
}

/** Past days stay visible, but the user can no longer pick them. */
export const DisabledDays: Story = {
  args: { disabled: { before: addDays(calendarToday, -3) } },
}
