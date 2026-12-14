import type { StoryObj } from '@storybook/react-vite'
import {
  CalendarEventChip,
  CalendarEventChipOpenTrigger,
  type CalendarEventChipProps,
  CalendarEventChipTime,
  CalendarEventChipTitle,
} from '@tc96/patterns'
import {
  type CalendarControls,
  calendarEventChipTones,
} from './calendar-controls.ts'
import type { CalendarHandlers } from './calendar-layouts.tsx'
import { type CalendarStoryMeta, calendarMeta } from './calendar-meta.tsx'

const meta = {
  ...calendarMeta,
  tags: ['!autodocs'],
  title: 'Patterns/Calendar/Layouts',
} satisfies CalendarStoryMeta

export default meta

type Story = StoryObj<CalendarControls & CalendarHandlers>

export const Day: Story = {
  args: { mode: 'day' },
}

export const Month: Story = {
  args: { mode: 'month' },
}

const SampleChip = ({
  label,
  ...props
}: Readonly<CalendarEventChipProps & { label: string }>) => (
  <CalendarEventChip {...props}>
    <CalendarEventChipTime>09:30</CalendarEventChipTime>
    <CalendarEventChipTitle>{label}</CalendarEventChipTitle>
    <CalendarEventChipOpenTrigger aria-label={`Abrir ${label}`} />
  </CalendarEventChip>
)

const chipGroupClassName = 'flex flex-col gap-2'

const chipGroupLabelClassName = 'font-medium text-muted-foreground text-xs'

export const EventChips: Story = {
  parameters: { calendarCanvas: false, controls: { disable: true } },
  render: () => (
    <div className="grid w-[36rem] max-w-full grid-cols-2 gap-6 p-4">
      <div className={chipGroupClassName}>
        <p className={chipGroupLabelClassName}>Tones</p>
        {calendarEventChipTones.map((tone) => (
          <SampleChip key={tone} label={tone} tone={tone} />
        ))}
      </div>
      <div className={chipGroupClassName}>
        <p className={chipGroupLabelClassName}>Variants</p>
        <SampleChip label="chip" tone="primary" />
        <div className="@container-size/calendar-item h-14">
          <SampleChip display="block" label="block" tone="primary" />
        </div>
        <SampleChip completed label="completed" tone="primary" />
      </div>
    </div>
  ),
}

export const WithoutTime: Story = {
  args: { time: false },
}

export const WithoutOpenTrigger: Story = {
  args: { openTrigger: false },
}
