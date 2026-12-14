import type { StoryObj } from '@storybook/react-vite'
import type { CalendarControls } from './calendar-controls.ts'
import type { CalendarHandlers } from './calendar-layouts.tsx'
import { type CalendarStoryMeta, calendarMeta } from './calendar-meta.tsx'

const meta = {
  ...calendarMeta,
  tags: ['!autodocs'],
  title: 'Patterns/Calendar/States',
} satisfies CalendarStoryMeta

export default meta

type Story = StoryObj<CalendarControls & CalendarHandlers>

export const Loading: Story = {
  args: { empty: true, loading: true },
}

export const Empty: Story = {
  args: { empty: true },
}
