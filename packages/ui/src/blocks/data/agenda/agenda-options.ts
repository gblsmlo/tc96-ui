import {
  CalendarBlankIcon,
  CheckSquareIcon,
  ClockIcon,
  FlagIcon,
  MapPinIcon,
  PhoneIcon,
  VideoCameraIcon,
} from '@phosphor-icons/react'
import type { CalendarEventChipTone } from '@tc96/ui/patterns/calendar/composition/calendar-event-chip/calendar-event-chip'
import type { DataOptionAppearance } from '../shared/properties/types'
import type { AgendaKind, AgendaModality, AgendaPeriod } from './types'

export const agendaPeriods: readonly AgendaPeriod[] = ['day', 'week', 'month']

export const agendaKinds: readonly AgendaKind[] = [
  'appointment',
  'task',
  'due',
  'deadline',
]

export const agendaModalities: readonly AgendaModality[] = [
  'in-person',
  'video',
  'phone',
]

export const agendaReschedulableKinds: readonly AgendaKind[] = [
  'appointment',
  'task',
]

export const agendaKindAppearance = {
  appointment: { icon: CalendarBlankIcon, tone: 'neutral' },
  deadline: { icon: FlagIcon, tone: 'danger' },
  due: { icon: ClockIcon, tone: 'warning' },
  task: { icon: CheckSquareIcon, tone: 'info' },
} as const satisfies Record<AgendaKind, DataOptionAppearance>

export const agendaModalityAppearance = {
  'in-person': { icon: MapPinIcon, tone: 'neutral' },
  phone: { icon: PhoneIcon, tone: 'neutral' },
  video: { icon: VideoCameraIcon, tone: 'neutral' },
} as const satisfies Record<AgendaModality, DataOptionAppearance>

export const agendaChipTones = {
  appointment: 'primary',
  deadline: 'destructive',
  due: 'warning',
  task: 'primary',
} as const satisfies Record<AgendaKind, NonNullable<CalendarEventChipTone>>
