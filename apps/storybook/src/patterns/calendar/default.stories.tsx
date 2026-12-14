import type { StoryObj } from '@storybook/react-vite'
import type { CalendarControls } from './calendar-controls.ts'
import type { CalendarHandlers } from './calendar-layouts.tsx'
import { type CalendarStoryMeta, calendarMeta } from './calendar-meta.tsx'

const meta = {
  ...calendarMeta,
  tags: ['!autodocs'],
  title: 'Patterns/Calendar/Default',
} satisfies CalendarStoryMeta

export default meta

type Story = StoryObj<CalendarControls & CalendarHandlers>

export const Default: Story = {}
