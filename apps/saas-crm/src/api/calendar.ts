import { keepPreviousData, queryOptions } from '@tanstack/react-query'
import type {
  CalendarEntry,
  CalendarPerson,
} from '@tc96/blocks/data/calendar/calendar-1'
import { request, send } from './http.ts'

export type EntrySchedule = Pick<CalendarEntry, 'allDay' | 'end' | 'start'>

export const calendarKey = ['calendar'] as const

export const calendarEntriesQuery = ({
  from,
  to,
}: {
  from: string
  to: string
}) =>
  queryOptions({
    placeholderData: keepPreviousData,
    queryFn: () =>
      request<CalendarEntry[]>(
        `/api/calendar/entries?${new URLSearchParams({ from, to })}`,
      ),
    queryKey: [...calendarKey, 'entries', from, to],
  })

export const calendarOwnersQuery = queryOptions({
  queryFn: () => request<CalendarPerson[]>('/api/calendar/owners'),
  queryKey: [...calendarKey, 'owners'],
  staleTime: Number.POSITIVE_INFINITY,
})

export const rescheduleEntry = ({
  id,
  schedule,
}: {
  id: string
  schedule: EntrySchedule
}) => send<CalendarEntry>('PATCH', `/api/calendar/entries/${id}`, schedule)
