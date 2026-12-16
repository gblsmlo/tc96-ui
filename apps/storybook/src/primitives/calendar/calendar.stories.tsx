import type { Meta, StoryObj } from '@storybook/react-vite'
import { Calendar } from '@tc96/primitives/calendar'
import { ComposedCalendar } from './calendar-fixtures.tsx'

const meta = {
  title: 'Primitives/Calendar',
  component: Calendar,
  tags: ['autodocs'],
  render: (args) => <ComposedCalendar {...args} />,
} satisfies Meta<typeof Calendar>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}
