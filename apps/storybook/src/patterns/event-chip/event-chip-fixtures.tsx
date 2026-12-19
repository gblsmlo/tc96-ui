import type { Decorator } from '@storybook/react-vite'
import {
  EventChip,
  type EventChipDisplay,
  EventChipOpenTrigger,
  type EventChipProps,
  EventChipTime,
  EventChipTitle,
  type EventChipTone,
} from '@tc96/patterns'

export const eventChipTones = [
  'primary',
  'success',
  'warning',
  'destructive',
] as const satisfies ReadonlyArray<NonNullable<EventChipTone>>

export const EventChipCanvas: Decorator = (Story) => (
  <div className="w-96 max-w-full p-4">
    <Story />
  </div>
)

export interface EventChipStoryArgs extends EventChipProps {
  label: string
  onOpen?: () => void
  openTrigger?: boolean
  time?: boolean
}

export const eventChipArgs: EventChipStoryArgs = {
  display: 'chip' satisfies EventChipDisplay,
  label: 'Item 1',
}

export const ComposedEventChip = ({
  label,
  onOpen,
  openTrigger = true,
  time = true,
  ...props
}: Readonly<EventChipStoryArgs>) => (
  <EventChip {...props}>
    {time ? <EventChipTime>09:30</EventChipTime> : null}
    <EventChipTitle>{label}</EventChipTitle>
    {openTrigger ? (
      <EventChipOpenTrigger aria-label={`Abrir ${label}`} onClick={onOpen} />
    ) : null}
  </EventChip>
)

export const BlockEventChip = (args: Readonly<EventChipStoryArgs>) => (
  <div className="@container-size/calendar-item h-14">
    <ComposedEventChip {...args} display="block" />
  </div>
)
