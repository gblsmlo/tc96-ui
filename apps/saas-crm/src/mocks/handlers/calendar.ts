import type { CalendarEntry } from '@tc96/blocks/data/calendar/calendar-1'
import { http, HttpResponse } from 'msw/http'
import type { EntrySchedule } from '../../api/calendar.ts'
import { owners } from '../records/calendar.ts'
import { store } from '../store.ts'

const overlapping = (
  entries: readonly CalendarEntry[],
  from: number,
  to: number,
) =>
  entries
    .filter((entry) => {
      const start = Date.parse(entry.start)
      const end = entry.end ? Date.parse(entry.end) : start
      return start < to && (end > from || start >= from)
    })
    .sort((a, b) => Date.parse(a.start) - Date.parse(b.start))

export const calendarHandlers = [
  http.get('/api/calendar/entries', ({ request }) => {
    const params = new URL(request.url).searchParams
    return HttpResponse.json(
      overlapping(
        store.entries,
        Date.parse(params.get('from') ?? ''),
        Date.parse(params.get('to') ?? ''),
      ),
    )
  }),
  http.get('/api/calendar/owners', () => HttpResponse.json(owners)),
  http.patch('/api/calendar/entries/:id', async ({ params, request }) => {
    const entry = store.entries.find(({ id }) => id === params.id)
    if (!entry) return HttpResponse.json(null, { status: 404 })
    Object.assign(entry, (await request.json()) as EntrySchedule)
    return HttpResponse.json(entry)
  }),
]
