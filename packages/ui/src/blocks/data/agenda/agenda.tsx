'use client'

import {
  type CalendarDate,
  calendarDateKey,
  parseCalendarDateKey,
} from '@tc96/ui/helpers/calendar-date'
import {
  fromZonedDateTime,
  toZonedDateTime,
} from '@tc96/ui/helpers/zoned-date-time'
import { CollectionView } from '@tc96/ui/patterns/collection-view/composition/collection-view/collection-view'
import {
  type CollectionViewInput,
  initialCollectionViewState,
} from '@tc96/ui/patterns/collection-view/core'
import type {
  CollectionViewParts,
  CollectionViewProps,
} from '@tc96/ui/patterns/collection-view/parts'
import { type ReactNode, useMemo, useState } from 'react'
import {
  defaultDataCollectionLocale,
  defaultDataCollectionTimeZone,
} from '../shared/collection/labels'
import { useControllable } from '../shared/collection/use-controllable'
import { agendaRange, createAgendaFormatters } from './agenda-calendar'
import { agendaKinds, agendaReschedulableKinds } from './agenda-options'
import { agendaParts } from './agenda-parts'
import { agendaView } from './agenda-view'
import type {
  AgendaEntry,
  AgendaPartsOptions,
  AgendaPeriod,
  AgendaPerson,
  AgendaRecord,
} from './types'

export type AgendaProps<D extends CollectionViewInput = typeof agendaView> =
  Omit<
    CollectionViewProps<D, AgendaPartsOptions>,
    'calendar' | 'definition' | 'parts' | 'records'
  > & {
    /** Overrides the default `agendaView` definition, typically produced with `extendCollectionView`. */
    definition?: D
    /** Overrides the default `agendaParts` map; `Agenda` always sets its `options`. */
    parts?: CollectionViewParts<NoInfer<D>, AgendaPartsOptions>
    /** Entries of the window of `anchor` and `period` (`agendaWindow` gives its bounds), already filtered and in display order. */
    records: readonly AgendaEntry[]
    /** Anchor day of the window as `YYYY-MM-DD`; the block keeps it locally when absent. */
    anchor?: string
    /** Called with the new anchor day, `YYYY-MM-DD`, when the person moves through periods. */
    onAnchorChange?: (anchor: string) => void
    /** The period on screen; the block keeps it locally when absent. */
    period?: AgendaPeriod
    /** Called with the new period when the person changes it. */
    onPeriodChange?: (period: AgendaPeriod) => void
    /** Instant treated as now, as an ISO string; defaults to the mount time. */
    now?: string
    /** Owner catalog for the Responsável cells. */
    owners?: readonly AgendaPerson[]
    /** First day of the week: `0` Sunday, `1` Monday. */
    weekStartsOn?: 0 | 1
  }

const noOwners: readonly AgendaPerson[] = []
const noRows: readonly AgendaRecord[] = []

/** Agenda window of a person or a team: appointments, tasks, due dates and deadlines as Calendário (Dia, Semana or Mês), Lista or Tabela, built on `CollectionView` with `agendaView` and `agendaParts` by default. The period and its anchor stay with the consumer; a drag reports the `reschedule` event, Cancelar the `cancel` event and a click on an empty slot the `createAt` event. Controlled: it never fetches, filters or pages `records`. */
export function Agenda<const D extends CollectionViewInput = typeof agendaView>(
  props: AgendaProps<D>,
): ReactNode {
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
  } = props as unknown as AgendaProps<typeof agendaView>
  const activeDefinition = definition ?? agendaView
  const { texts } = activeDefinition
  const [shownState, setShownState] = useState(() => ({
    ...initialCollectionViewState(activeDefinition),
    ...defaultState,
  }))
  const { groupBy, layout } = state ?? shownState
  const [mountedAt] = useState(() => new Date())
  const today = useMemo(
    () => toZonedDateTime(now ? new Date(now) : mountedAt, timeZone).date,
    [mountedAt, now, timeZone],
  )
  const [period, setPeriod] = useControllable<AgendaPeriod>(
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
    () => createAgendaFormatters(locale, timeZone, weekStartsOn),
    [locale, timeZone, weekStartsOn],
  )
  const firstDayKey = calendarDateKey(
    agendaRange(anchorDate, period, weekStartsOn)[0] ?? anchorDate,
  )

  const rows = useMemo<AgendaRecord[]>(
    () =>
      records.map((entry) => {
        const day = formatters.dayKeyOf(entry.start)
        return { ...entry, day: day < firstDayKey ? firstDayKey : day }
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
      kinds: agendaKinds
        .filter((kind) => rows.some((row) => row.kind === kind))
        .map((id) => ({ id, label: texts.kinds[id] })),
    }),
    [anchorDate, catalogs, formatters, rows, texts],
  )
  const orderedRows = useMemo(() => {
    if (layout !== 'datatable' || groupBy === null) return rows
    const options = groupBy === 'day' ? groupCatalogs.days : groupCatalogs.kinds
    const rank = new Map(options.map(({ id }, index) => [id, index]))
    const rankOf = (row: AgendaRecord) => rank.get(row[groupBy]) ?? rank.size
    return [...rows].sort((a, b) => rankOf(a) - rankOf(b))
  }, [groupBy, groupCatalogs, layout, rows])

  const base = parts ?? agendaParts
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
  const calendar: CollectionViewProps<
    typeof agendaView,
    AgendaPartsOptions
  >['calendar'] = {
    anchor: fromZonedDateTime({ date: anchorDate, minutes: 720 }, timeZone),
    canRescheduleRecord: (entry) =>
      agendaReschedulableKinds.includes(entry.kind),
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
  } as unknown as CollectionViewProps<typeof agendaView, AgendaPartsOptions>
  return <CollectionView {...mounted} />
}
