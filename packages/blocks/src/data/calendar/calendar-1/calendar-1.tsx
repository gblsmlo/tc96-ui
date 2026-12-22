'use client'

import {
  type CalendarDate,
  calendarDateKey,
  parseCalendarDateKey,
} from '@tc96/core/helpers/calendar-date'
import {
  fromZonedDateTime,
  toZonedDateTime,
} from '@tc96/core/helpers/zoned-date-time'
import { Collection } from '@tc96/patterns/collection/composition/collection/collection'
import {
  type CollectionDefinition,
  initialCollectionState,
} from '@tc96/patterns/collection/core'
import type {
  CollectionParts,
  CollectionProps,
} from '@tc96/patterns/collection/parts'
import {
  type EventCalendar,
  eventCalendarLabels,
} from '@tc96/primitives/lib/vocabulary'
import { type ReactNode, useMemo, useState } from 'react'
import {
  defaultDataCollectionLocale,
  defaultDataCollectionTimeZone,
} from '../../shared/collection/labels'
import { useControllable } from '../../shared/collection/use-controllable'
import { calendar1Definition } from './calendar-1-definition'
import { calendar1Parts } from './calendar-1-parts'
import {
  calendarCanCancel,
  calendarKinds,
  calendarModalities,
  calendarReschedulableKinds,
} from './lib/calendar-options'
import {
  calendarPeriodRange,
  createCalendarFormatters,
} from './lib/calendar-range'
import type {
  CalendarEntry,
  CalendarPartsOptions,
  CalendarPeriod,
  CalendarPerson,
  CalendarRecord,
} from './types'

export type Calendar1Props<
  D extends CollectionDefinition = typeof calendar1Definition,
> = Omit<
  CollectionProps<D, CalendarPartsOptions>,
  'calendar' | 'definition' | 'parts' | 'records'
> & {
  /** Overrides the default `calendar1Definition` definition, typically produced with `extendCollection`. */
  definition?: D
  /** Overrides the default `calendar1Parts` map; `Calendar` always sets its `options`. */
  parts?: CollectionParts<NoInfer<D>, CalendarPartsOptions>
  /** Entries of the window of `anchor` and `period` (`calendarWindow` gives its bounds), already filtered and in display order. */
  records: readonly CalendarEntry[]
  /** Anchor day of the window as `YYYY-MM-DD`; the block keeps it locally when absent. */
  anchor?: string
  /** Called with the new anchor day, `YYYY-MM-DD`, when the person moves through periods. */
  onAnchorChange?: (anchor: string) => void
  /** The period on screen; the block keeps it locally when absent. */
  period?: CalendarPeriod
  /** Called with the new period when the person changes it. */
  onPeriodChange?: (period: CalendarPeriod) => void
  /** Instant treated as now, as an ISO string; defaults to the mount time. */
  now?: string
  /** Owner catalog for the Responsável cells. */
  owners?: readonly CalendarPerson[]
  /** First day of the week: `0` Sunday, `1` Monday. */
  weekStartsOn?: 0 | 1
}

const noOwners: readonly CalendarPerson[] = []

const calendarGroupings = {
  day: { catalog: 'days', field: 'day' },
  kind: { catalog: 'kinds', field: 'kind' },
  modality: { catalog: 'modalities', field: 'modality' },
  owner: { catalog: 'owners', field: 'ownerId' },
  calendar: { catalog: 'calendars', field: 'calendar' },
} as const

const eventCalendars = Object.keys(eventCalendarLabels) as EventCalendar[]
const noRows: readonly CalendarRecord[] = []

/** Calendar window of a person or a team: appointments, tasks, due dates and deadlines as Calendário (Dia, Semana or Mês), Lista or Tabela, built on `Collection` with `calendar1Definition` and `calendar1Parts` by default. The period and its anchor stay with the consumer; a drag reports the `reschedule` event, in the selection bar of Lista and Tabela Abrir runs the `open` action on one selected entry and Cancelar the `cancel` action on the selected appointments not yet done, and a click on an empty slot the `createAt` event. Controlled: it never fetches, filters or pages `records`. */
export function Calendar1<
  const D extends CollectionDefinition = typeof calendar1Definition,
>(props: Calendar1Props<D>): ReactNode {
  const {
    anchor: anchorProp,
    catalogs,
    defaultState,
    definition,
    locale = defaultDataCollectionLocale,
    now,
    onAction,
    onAnchorChange,
    onPeriodChange,
    onStateChange,
    owners = noOwners,
    parts,
    pending,
    period: periodProp,
    records,
    state,
    timeZone = defaultDataCollectionTimeZone,
    weekStartsOn = 1,
    ...rest
  } = props as unknown as Calendar1Props<typeof calendar1Definition>
  const activeDefinition = definition ?? calendar1Definition
  const { texts } = activeDefinition
  const [shownState, setShownState] = useState(() => ({
    ...initialCollectionState(activeDefinition),
    ...defaultState,
  }))
  const { groupBy, layout } = state ?? shownState
  const [mountedAt] = useState(() => new Date())
  const today = useMemo(
    () => toZonedDateTime(now ? new Date(now) : mountedAt, timeZone).date,
    [mountedAt, now, timeZone],
  )
  const [period, setPeriod] = useControllable<CalendarPeriod>(
    periodProp,
    'week',
    onPeriodChange,
  )
  const [anchor, setAnchor] = useControllable(
    anchorProp,
    calendarDateKey(today),
    onAnchorChange,
  )
  const anchorDate = useMemo(
    () => parseCalendarDateKey(anchor) ?? today,
    [anchor, today],
  )
  const formatters = useMemo(
    () => createCalendarFormatters(locale, timeZone, weekStartsOn),
    [locale, timeZone, weekStartsOn],
  )
  const firstDayKey = calendarDateKey(
    calendarPeriodRange(anchorDate, period, weekStartsOn)[0] ?? anchorDate,
  )

  const rows = useMemo<CalendarRecord[]>(
    () =>
      records.map((entry) => {
        const day = formatters.dayKeyOf(entry.start)
        return {
          ...entry,
          cancelable: calendarCanCancel(entry),
          day: day < firstDayKey ? firstDayKey : day,
        }
      }),
    [firstDayKey, formatters, records],
  )
  const groupCatalogs = useMemo(
    () => ({
      ...catalogs,
      days: [...new Set(rows.map(({ day }) => day))].sort().map((id) => ({
        id,
        label: formatters.dayLabel(parseCalendarDateKey(id) ?? anchorDate),
      })),
      kinds: calendarKinds
        .filter((kind) => rows.some((row) => row.kind === kind))
        .map((id) => ({ id, label: texts.kinds[id] })),
      modalities: calendarModalities
        .filter((modality) => rows.some((row) => row.modality === modality))
        .map((id) => ({ id, label: texts.modalities[id] })),
      owners: owners
        .filter(({ id }) => rows.some((row) => row.ownerId === id))
        .map(({ id, label }) => ({ id, label })),
      people: owners.map(({ id, label }) => ({ id, label })),
      calendars: eventCalendars
        .filter((calendar) => rows.some((row) => row.calendar === calendar))
        .map((id) => ({ id, label: eventCalendarLabels[id] })),
    }),
    [anchorDate, catalogs, formatters, owners, rows, texts],
  )
  const orderedRows = useMemo(() => {
    if (layout !== 'datatable' || groupBy === null) return rows
    const grouping = calendarGroupings[groupBy]
    const rank = new Map<string, number>(
      groupCatalogs[grouping.catalog].map(({ id }, index) => [id, index]),
    )
    const rankOf = (row: CalendarRecord) =>
      rank.get(row[grouping.field] ?? '') ?? rank.size
    return [...rows].sort((a, b) => rankOf(a) - rankOf(b))
  }, [groupBy, groupCatalogs, layout, rows])

  const base = parts ?? calendar1Parts
  const mountedParts = useMemo(
    () => ({
      ...base,
      options: {
        anchor: anchorDate,
        formatters,
        onAnchorChange: (date: CalendarDate) =>
          setAnchor(calendarDateKey(date)),
        onPeriodChange: setPeriod,
        owners,
        period,
        today,
      },
    }),
    [anchorDate, base, formatters, owners, period, setAnchor, setPeriod, today],
  )
  const calendar: CollectionProps<
    typeof calendar1Definition,
    CalendarPartsOptions
  >['calendar'] = {
    anchor: fromZonedDateTime({ date: anchorDate, minutes: 720 }, timeZone),
    canRescheduleRecord: (entry) =>
      calendarReschedulableKinds.includes(entry.kind),
    getRecordSchedule: (entry) => ({
      end: entry.end ? new Date(entry.end) : null,
      isAllDay: entry.allDay,
      start: new Date(entry.start),
    }),
    mode: period,
    now: now ? new Date(now) : undefined,
    onDaySelect: (date) => {
      setPeriod('day')
      setAnchor(calendarDateKey(date))
    },
    onSlotSelect: onAction
      ? (slot) =>
          onAction({
            event: 'createAt',
            payload: {
              end: fromZonedDateTime(
                { date: slot.day, minutes: slot.endMinutes },
                timeZone,
              ).toISOString(),
              start: fromZonedDateTime(
                { date: slot.day, minutes: slot.startMinutes },
                timeZone,
              ).toISOString(),
            },
            type: 'event',
          })
      : undefined,
    weekStartsOn,
  }

  const mounted = {
    ...rest,
    calendar,
    catalogs: groupCatalogs,
    defaultState,
    definition: activeDefinition,
    locale,
    onAction,
    onStateChange: (
      next: typeof shownState,
      change: Parameters<NonNullable<typeof onStateChange>>[1],
    ) => {
      setShownState(next)
      onStateChange?.(next, change)
    },
    parts: mountedParts,
    pending,
    records: pending && layout === 'calendar' ? noRows : orderedRows,
    state,
    timeZone,
  } as unknown as CollectionProps<
    typeof calendar1Definition,
    CalendarPartsOptions
  >
  return <Collection {...mounted} />
}
