import type { Meta, StoryObj } from '@storybook/react-vite'
import { Calendar } from '@tc96/primitives/calendar'
import { ComposedCalendar } from './calendar-fixtures.tsx'

const meta = {
  title: 'Primitives/Calendar/Variants',
  component: Calendar,
  tags: ['!autodocs'],
  render: (args) => <ComposedCalendar {...args} />,
} satisfies Meta<typeof Calendar>

export default meta

type Story = StoryObj<typeof meta>

/** For a calendar that sits next to round controls, such as time slots or avatars. */
export const Circle: Story = { args: { dayShape: 'circle' } }
