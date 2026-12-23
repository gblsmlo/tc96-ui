import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import {
  type Calendar1Props,
  type CalendarPeriod,
  calendarWindow,
} from '@tc96/blocks/data/calendar/calendar-1'
import { useState } from 'react'
import {
  calendarEntriesQuery,
  calendarKey,
  calendarOwnersQuery,
  rescheduleEntry,
} from '../../api/calendar.ts'
import { calendar1DefinitionPtBr } from '../../texts/calendar-1-definition.ts'

// The day of the example records, fixed so that the screen does not change with the clock.
export const calendarNow = '2026-11-25T13:00:00.000Z'
export const calendarTimeZone = 'America/Sao_Paulo'
const initialAnchor = '2026-11-25'
const initialPeriod: CalendarPeriod = 'week'

export const initialCalendarWindow = calendarWindow(
  initialAnchor,
  initialPeriod,
  calendarTimeZone,
)

// This page only reads and reschedules: no create, open or cancel. The list shows the whole window.
const {
  actions: _actions,
  create: _create,
  defaults,
  filterLayouts: _filterLayouts,
  filters: _filters,
  pageSizes: _pageSizes,
  pagination: _pagination,
  savePreference: _savePreference,
  selection: _selection,
  sorts: _sorts,
  ...definition
} = calendar1DefinitionPtBr

export const calendarDefinition = {
  ...definition,
  defaults: {
    groupBy: defaults.groupBy,
    visibleColumns: defaults.visibleColumns,
  },
}

type CalendarAction = Parameters<
  NonNullable<Calendar1Props<typeof calendarDefinition>['onAction']>
>[0]

export function useCalendar() {
  const queryClient = useQueryClient()
  const [anchor, setAnchor] = useState(initialAnchor)
  const [period, setPeriod] = useState(initialPeriod)
  const entries = useQuery(
    calendarEntriesQuery(calendarWindow(anchor, period, calendarTimeZone)),
  )
  const owners = useQuery(calendarOwnersQuery)
  const reschedule = useMutation({
    mutationFn: rescheduleEntry,
    onSettled: () =>
      queryClient.invalidateQueries({
        queryKey: [...calendarKey, 'entries'],
      }),
  })

  const onAction = (action: CalendarAction) => {
    if (action.type === 'retry') return void entries.refetch()
    if (action.type !== 'event' || action.event !== 'reschedule') return
    const { end, isAllDay, recordKey, start } = action.payload
    reschedule.mutate({
      id: recordKey,
      schedule: {
        allDay: isAllDay,
        end: end ? end.toISOString() : null,
        start: start.toISOString(),
      },
    })
  }

  return {
    anchor,
    error: entries.isError && !entries.isFetching,
    onAction,
    onAnchorChange: setAnchor,
    onPeriodChange: setPeriod,
    owners: owners.data,
    period,
    pending: entries.isPending || entries.isPlaceholderData,
    records: entries.data ?? [],
    writeFailed: reschedule.isError,
  }
}
