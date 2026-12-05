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
import type { CollectionCalendarViewProps } from '@tc96/ui/patterns/collection/composition/collection-layout-outlet'
import { useDataTable } from '@tc96/ui/patterns/data-table/use-data-table'
import { useMemo, useState } from 'react'
import {
  DataCollection,
  type DataCollectionDefinition,
} from '../shared/collection/data-collection'
import { DataCollectionFrame } from '../shared/collection/data-collection-frame'
import {
  DataCollectionReloading,
  dataCollectionLoadState,
  isDataCollectionReloading,
} from '../shared/collection/data-collection-load-state'
import {
  defaultDataCollectionLocale,
  defaultDataCollectionTimeZone,
} from '../shared/collection/labels'
import {
  useControllable,
  useStableHandler,
} from '../shared/collection/use-controllable'
import {
  agendaRange,
  createAgendaFormatters,
  shiftAgendaAnchor,
} from './agenda-calendar'
import { createAgendaColumns } from './agenda-columns'
import { type AgendaFieldContext, createAgendaOptions } from './agenda-fields'
import { agendaKinds, agendaReschedulableKinds } from './agenda-options'
import { renderAgendaCalendarChip, renderAgendaListRow } from './agenda-records'
import { AgendaSkeleton } from './agenda-skeleton'
import { AgendaToolbar } from './agenda-toolbar'
import { resolveAgendaLabels } from './labels'
import type {
  AgendaEntry,
  AgendaGroupBy,
  AgendaMode,
  AgendaPeriod,
  AgendaProps,
} from './types'

export {
  agendaKinds,
  agendaModalities,
  agendaModes,
  agendaPeriods,
} from './agenda-options'

const noOwners: NonNullable<AgendaProps['owners']> = []
const noEntries: AgendaEntry[] = []

/** Agenda window of a person or a team: appointments, tasks, due dates and deadlines on the collection calendar (Dia, Semana or Mês) or as a Lista or a Tabela, with period navigation, filters, drag to reschedule and create on an empty slot. Composes the collection toolbar, the calendar event chip and the shared data collection. Controlled: it never fetches, filters or pages `entries`; the app reads the window of the anchor and period (`agendaWindow` gives its bounds) and passes the result. */
export function Agenda({
  anchor: anchorProp,
  className,
  collapsedGroupIds,
  entries,
  error,
  filtered = false,
  groupBy: groupByProp,
  labels: labelsProp,
  locale = defaultDataCollectionLocale,
  mode: modeProp,
  now,
  onAnchorChange,
  onCancel,
  onCollapsedGroupIdsChange,
  onCreate,
  onGroupByChange,
  onModeChange,
  onOpen,
  onPeriodChange,
  onReschedule,
  onRetry,
  owners = noOwners,
  pending,
  period: periodProp,
  timeZone = defaultDataCollectionTimeZone,
  weekStartsOn = 1,
}: Readonly<AgendaProps>) {
  const labels = useMemo(() => resolveAgendaLabels(labelsProp), [labelsProp])
  const [mountedAt] = useState(() => new Date())
  const today = useMemo(
    () => toZonedDateTime(now ? new Date(now) : mountedAt, timeZone).date,
    [mountedAt, now, timeZone],
  )
  const todayKey = calendarDateKey(today)
  const [mode] = useControllable<AgendaMode>(modeProp, 'calendar', onModeChange)
  const [period, setPeriod] = useControllable<AgendaPeriod>(
    periodProp,
    'week',
    onPeriodChange,
  )
  const [anchor, setAnchor] = useControllable(
    anchorProp,
    todayKey,
    onAnchorChange,
  )
  const [groupBy] = useControllable<AgendaGroupBy | null>(
    groupByProp,
    'day',
    onGroupByChange,
  )
  const openEntry = useStableHandler(onOpen)
  const cancelEntry = useStableHandler(onCancel)
  const create = useStableHandler(onCreate)

  const anchorDate = useMemo<CalendarDate>(
    () => parseCalendarDateKey(anchor) ?? today,
    [anchor, today],
  )
  const formatters = useMemo(
    () => createAgendaFormatters(locale, timeZone, weekStartsOn),
    [locale, timeZone, weekStartsOn],
  )
  const firstDayKey = useMemo(
    () =>
      calendarDateKey(
        agendaRange(anchorDate, period, weekStartsOn)[0] ?? anchorDate,
      ),
    [anchorDate, period, weekStartsOn],
  )
  const goTo = (date: CalendarDate) => setAnchor(calendarDateKey(date))

  const context = useMemo<AgendaFieldContext>(
    () => ({
      ...createAgendaOptions(labels),
      formatters,
      labels,
      onCancel: cancelEntry,
      onOpen: openEntry,
      owners,
    }),
    [cancelEntry, formatters, labels, openEntry, owners],
  )

  const isReloading =
    mode !== 'calendar' && isDataCollectionReloading(pending, entries.length)
  const records = pending && !isReloading ? noEntries : entries

  const collection = useMemo<DataCollectionDefinition<AgendaEntry>>(() => {
    const dayOf = (entry: AgendaEntry) => {
      const key = formatters.dayKeyOf(entry.start)
      return key < firstDayKey ? firstDayKey : key
    }
    const dayKeys = [...new Set(records.map(dayOf))].sort()
    const kinds = agendaKinds.filter((kind) =>
      records.some((entry) => entry.kind === kind),
    )
    return {
      getKey: (entry) => entry.id,
      getLabel: (entry) => entry.title,
      groupings: [
        {
          getGroupId: dayOf,
          id: 'day',
          label: labels.groupings.day,
          options: dayKeys.map((key) => {
            const date = parseCalendarDateKey(key) ?? anchorDate
            return { id: key, label: formatters.dayLabel(date) }
          }),
        },
        {
          getGroupId: (entry) => entry.kind,
          id: 'kind',
          label: labels.groupings.kind,
          options: kinds.map((kind) => ({
            id: kind,
            label: labels.kinds[kind],
          })),
        },
      ],
      records,
    }
  }, [anchorDate, firstDayKey, formatters, labels, records])

  const tableRecords = useMemo(() => {
    const dimension =
      mode === 'table'
        ? collection.groupings.find(({ id }) => id === groupBy)
        : undefined
    if (!dimension) return records
    const rank = new Map(
      dimension.options.map((option, index) => [option.id, index]),
    )
    const rankOf = (entry: AgendaEntry) =>
      rank.get(dimension.getGroupId(entry) ?? '') ?? rank.size
    return [...records].sort((a, b) => rankOf(a) - rankOf(b))
  }, [collection, groupBy, mode, records])

  const columns = useMemo(() => createAgendaColumns(context), [context])
  const { table } = useDataTable<AgendaEntry>({
    columns,
    data: tableRecords,
    getRowId: (entry) => entry.id,
  })

  const calendar = useMemo<CollectionCalendarViewProps<AgendaEntry>>(
    () => ({
      anchor: fromZonedDateTime({ date: anchorDate, minutes: 720 }, timeZone),
      canRescheduleRecord: (entry) =>
        agendaReschedulableKinds.includes(entry.kind),
      getRecordSchedule: (entry) => ({
        end: entry.end ? new Date(entry.end) : null,
        isAllDay: entry.allDay,
        start: new Date(entry.start),
      }),
      loading: Boolean(pending),
      loadingLabel: labels.loading,
      locale,
      mode: period,
      now: now ? new Date(now) : undefined,
      onRecordReschedule: onReschedule
        ? (change) => {
            if (!agendaReschedulableKinds.includes(change.record.kind))
              return false
            return onReschedule({
              allDay: change.isAllDay,
              end: change.end ? change.end.toISOString() : null,
              entry: change.record,
              start: change.start.toISOString(),
            })
          }
        : undefined,
      onDaySelect: (date) => {
        setPeriod('day')
        setAnchor(calendarDateKey(date))
      },
      onSlotSelect: create
        ? (slot) =>
            create({
              end: fromZonedDateTime(
                { date: slot.day, minutes: slot.endMinutes },
                timeZone,
              ).toISOString(),
              start: fromZonedDateTime(
                { date: slot.day, minutes: slot.startMinutes },
                timeZone,
              ).toISOString(),
            })
        : undefined,
      renderRecord: renderAgendaCalendarChip(context),
      timeZone,
      weekStartsOn,
    }),
    [
      anchorDate,
      context,
      create,
      labels.loading,
      locale,
      now,
      onReschedule,
      pending,
      period,
      setAnchor,
      setPeriod,
      timeZone,
      weekStartsOn,
    ],
  )

  const loadState = dataCollectionLoadState({
    error: error && !pending,
    labels,
    onRetry,
    pending: pending && !isReloading && mode !== 'calendar',
    skeleton: <AgendaSkeleton label={labels.loading} />,
  })

  return (
    <DataCollectionFrame
      className={className}
      data-block="agenda"
      title={labels.title}
      toolbar={
        <AgendaToolbar
          labels={labels}
          onCreate={create ? () => create() : undefined}
          onNext={() => goTo(shiftAgendaAnchor(anchorDate, period, 1))}
          onPeriodChange={setPeriod}
          onPrevious={() => goTo(shiftAgendaAnchor(anchorDate, period, -1))}
          onToday={() => setAnchor(todayKey)}
          period={period}
          periodTitle={formatters.periodTitle(anchorDate, period)}
        />
      }
    >
      {loadState ?? (
        <DataCollectionReloading label={labels.loading} reloading={isReloading}>
          <DataCollection<AgendaEntry>
            calendar={calendar}
            collapsedGroupIds={collapsedGroupIds}
            collection={collection}
            emptyGroupMessage={labels.emptyGroup}
            emptyMessage={filtered ? labels.noResult : labels.empty}
            getGroupToggleLabel={labels.groupToggle}
            getRowOpenLabel={(entry) => labels.openEntry(entry.title)}
            groupBy={records.length > 0 ? groupBy : null}
            label={labels.title}
            mode={mode}
            onCollapsedGroupIdsChange={
              onCollapsedGroupIdsChange
                ? (groupIds) => onCollapsedGroupIdsChange([...groupIds])
                : undefined
            }
            onOpen={openEntry}
            renderListRecord={renderAgendaListRow(context)}
            table={table}
          />
        </DataCollectionReloading>
      )}
    </DataCollectionFrame>
  )
}
