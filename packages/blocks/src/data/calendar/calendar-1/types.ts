import type { CalendarDate } from '@tc96/core/helpers/calendar-date'
import type { EventCalendar } from '@tc96/core/vocabulary'
import type { CollectionCalendarViewProps } from '@tc96/patterns/collection/composition/collection-layout-outlet'
import type { DataCollectionPerson } from '../../shared/collection/types'

export type CalendarPeriod = 'day' | 'month' | 'week'

export type CalendarKind = 'appointment' | 'deadline' | 'due' | 'task'

export type CalendarModality = 'in-person' | 'phone' | 'video'

export type CalendarPerson = DataCollectionPerson

export interface CalendarEntry {
  allDay: boolean
  /** The calendar the entry belongs to: Pessoal, Atendimentos or Vendas. */
  calendar?: EventCalendar | null
  caption?: string | null
  completed?: boolean
  end: string | null
  /** A favorite of the person: a star after the title in the list and the table, and the Favorites filter in every layout. */
  favorite?: boolean
  id: string
  kind: CalendarKind
  location?: string | null
  modality?: CalendarModality | null
  ownerId?: string | null
  start: string
  title: string
}

/** An entry as the collection draws it: `day` is the key (`YYYY-MM-DD`) of the day the list and the table group it under, never before the first day of the period. */
export interface CalendarRecord extends CalendarEntry {
  /** An appointment not yet done: the only entry Cancel acts on. */
  cancelable: boolean
  day: string
}

/** The empty time-grid slot a click asks to create in, reported as the `createAt` event. */
export interface CalendarSlot {
  end: string
  start: string
}

/** The payload of the `reschedule` event: the record, its old window and the new one. */
export type CalendarReschedule = Parameters<
  NonNullable<CollectionCalendarViewProps<CalendarRecord>['onRecordReschedule']>
>[0]

export interface CalendarFormatters {
  dayKeyOf: (instant: string) => string
  dayLabel: (date: CalendarDate) => string
  periodTitle: (anchor: CalendarDate, period: CalendarPeriod) => string
  time: (instant: string) => string
  when: (entry: CalendarEntry, allDayLabel: string) => string[]
}

export interface CalendarWindow {
  from: string
  to: string
}

export interface CalendarPartsOptions {
  /** The day the period is anchored on. */
  readonly anchor: CalendarDate
  readonly formatters: CalendarFormatters
  /** Called with the day the period moves to. */
  readonly onAnchorChange: (anchor: CalendarDate) => void
  /** Called with the period the person picks. */
  readonly onPeriodChange: (period: CalendarPeriod) => void
  /** The owner catalog of the Owner cells; the cells render nothing without it. */
  readonly owners: readonly CalendarPerson[]
  readonly period: CalendarPeriod
  readonly today: CalendarDate
}
