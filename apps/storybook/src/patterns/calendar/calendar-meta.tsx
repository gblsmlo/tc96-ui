import type { Meta } from '@storybook/react-vite'
import {
  CalendarEventChip,
  CalendarEventChipOpenTrigger,
  CalendarEventChipTime,
  CalendarEventChipTitle,
  CalendarItemSkeleton,
  CalendarView,
} from '@tc96/patterns'
import { metaComponent } from '../../test-utils/meta-component'
import { CalendarCanvas } from './calendar-canvas.tsx'
import {
  type CalendarControls,
  calendarControlArgs,
  calendarControlArgTypes,
} from './calendar-controls.ts'
import { type CalendarHandlers, ComposedCalendar } from './calendar-layouts.tsx'

export type CalendarStoryMeta = Meta<CalendarControls & CalendarHandlers>

export const calendarSubcomponents = {
  CalendarEventChip,
  CalendarEventChipOpenTrigger,
  CalendarEventChipTime,
  CalendarEventChipTitle,
  CalendarItemSkeleton,
}

export const calendarMeta = {
  args: calendarControlArgs,
  argTypes: calendarControlArgTypes,
  component: metaComponent(CalendarView),
  decorators: [CalendarCanvas],
  parameters: {
    controls: {
      exclude: ['empty', 'loading', 'mode'],
    },
  },
  render: (args: CalendarControls & CalendarHandlers) => (
    <ComposedCalendar {...args} />
  ),
} satisfies CalendarStoryMeta
