import type { StoryObj } from '@storybook/react-vite'
import type { CalendarControls } from './calendar-controls.ts'
import type { CalendarHandlers } from './calendar-layouts.tsx'
import {
  type CalendarStoryMeta,
  calendarMeta,
  calendarSubcomponents,
} from './calendar-meta.tsx'

const meta = {
  ...calendarMeta,
  subcomponents: calendarSubcomponents,
  title: 'Patterns/Calendar',
} satisfies CalendarStoryMeta

export default meta

type Story = StoryObj<CalendarControls & CalendarHandlers>

export const Default: Story = {
  tags: ['!dev', '!test'],
}
