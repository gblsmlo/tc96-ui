import type {
  CalendarEntry,
  CalendarReschedule,
} from '@tc96/blocks/data/calendar/calendar-1'
import { calendarDateKey } from '@tc96/core/helpers/calendar-date'
import { toZonedDateTime } from '@tc96/core/helpers/zoned-date-time'
import type { CollectionResource } from '../../shared/collection-resource.ts'
import { rescheduleRefusal } from './calendar-1-server.ts'
import {
  calendarTimeZone,
  entries,
  entriesBetween,
  owners,
} from './calendar-1.ts'
import { calendar1Definition } from '@tc96/blocks/data/calendar/calendar-1'
import { withTexts } from '@tc96/core/texts'
import { calendar1Texts } from '@tc96/locales/pt-BR/blocks/data/calendar'

type SentReschedule = Omit<CalendarReschedule, 'end' | 'start'> & {
  readonly end: Date | string | null
  readonly start: Date | string
}

/** The dates of a reschedule arrive as text on the server and as `Date` on the screen. */
const rescheduleOf = (payload: unknown): CalendarReschedule => {
  const { end, start, ...rest } = payload as SentReschedule
  return {
    ...rest,
    end: end ? new Date(end) : null,
    start: new Date(start),
  } as CalendarReschedule
}

export const calendarResource: CollectionResource<CalendarEntry> = {
  definition: withTexts(calendar1Definition, calendar1Texts),
  events: ['reschedule'],
  fields: {
    day: ({ start }) =>
      calendarDateKey(toZonedDateTime(new Date(start), calendarTimeZone).date),
    when: 'start',
  },
  groups: { owner: owners.map(({ id }) => id) },
  inView: (entry, { params }) =>
    params === undefined ||
    entriesBetween([entry], params.from ?? '', params.to ?? '').length > 0,
  path: '/api/calendar',
  records: entries,
  reduce: (records, { action, event, id, ids, payload, record, type }) => {
    if (type === 'replace')
      return records.map((entry) =>
        entry.id === id ? (record as CalendarEntry) : entry,
      )
    if (action === 'cancel')
      return records.filter((entry) => !ids?.includes(entry.id))
    if (event !== 'reschedule') return undefined
    const { end, isAllDay, recordKey, start } = rescheduleOf(payload)
    return records.map((entry) =>
      entry.id === recordKey
        ? {
            ...entry,
            allDay: isAllDay,
            end: end ? end.toISOString() : null,
            start: start.toISOString(),
          }
        : entry,
    )
  },
  refusalOf: (records, { event, payload }) =>
    event === 'reschedule'
      ? rescheduleRefusal(records, rescheduleOf(payload))
      : null,
}
