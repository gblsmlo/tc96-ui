import {
  CalendarBlankIcon,
  CheckSquareIcon,
  ClockIcon,
  FlagIcon,
  MapPinIcon,
  PhoneIcon,
  VideoCameraIcon,
} from '@phosphor-icons/react'
import type { EventChipTone } from '@tc96/patterns/calendar-view/composition/event-chip/event-chip'
import type { DataOptionAppearance } from '../../../shared/properties/types'
import type {
  CalendarEntry,
  CalendarKind,
  CalendarModality,
  CalendarPeriod,
} from '../types'

export const calendarPeriods: readonly CalendarPeriod[] = [
  'day',
  'week',
  'month',
]

export const calendarKinds: readonly CalendarKind[] = [
  'appointment',
  'task',
  'due',
  'deadline',
]

export const calendarModalities: readonly CalendarModality[] = [
  'in-person',
  'video',
  'phone',
]

export const calendarCalendars: readonly NonNullable<
  CalendarEntry['calendar']
>[] = ['appointments', 'personal', 'sales']

export const calendarReschedulableKinds: readonly CalendarKind[] = [
  'appointment',
  'task',
]

export const calendarKindAppearance = {
  appointment: { icon: CalendarBlankIcon, tone: 'neutral' },
  deadline: { icon: FlagIcon, tone: 'danger' },
  due: { icon: ClockIcon, tone: 'warning' },
  task: { icon: CheckSquareIcon, tone: 'info' },
} as const satisfies Record<CalendarKind, DataOptionAppearance>

export const calendarModalityAppearance = {
  'in-person': { icon: MapPinIcon, tone: 'neutral' },
  phone: { icon: PhoneIcon, tone: 'neutral' },
  video: { icon: VideoCameraIcon, tone: 'neutral' },
} as const satisfies Record<CalendarModality, DataOptionAppearance>

export const calendarChipTones = {
  appointment: 'primary',
  deadline: 'destructive',
  due: 'warning',
  task: 'primary',
} as const satisfies Record<CalendarKind, NonNullable<EventChipTone>>

export const calendarCanCancel = (entry: CalendarEntry) =>
  entry.kind === 'appointment' && !entry.completed
