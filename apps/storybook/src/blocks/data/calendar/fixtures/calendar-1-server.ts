import {
  type RecordDialogCalendar1Props,
  type RecordDialogCalendar1Slot,
  type RecordDialogCalendar1Values,
  type RecordDialogCalendarPerson,
  recordDialogCalendarSlotFromCalendar,
} from '@tc96/blocks/application/record-dialog/calendar/record-dialog-calendar-1'
import {
  type Calendar1Props,
  type CalendarEntry,
  type CalendarModality,
  type CalendarPerson,
  type CalendarReschedule,
  type CalendarSlot,
  calendarKinds,
  calendarModalities,
} from '@tc96/blocks/data/calendar/calendar-1'
import { parseCalendarDateKey } from '@tc96/core/helpers/calendar-date'
import { toZonedDateTime } from '@tc96/core/helpers/zoned-date-time'

export const calendarLatency = { load: 400, save: 500 }

export const wait = (ms: number) =>
  new Promise<void>((resolve) => setTimeout(resolve, ms))

export const byStart = (a: CalendarEntry, b: CalendarEntry) =>
  Date.parse(a.start) - Date.parse(b.start)

const overlaps = (a: CalendarEntry, start: number, end: number) => {
  const aStart = Date.parse(a.start)
  const aEnd = a.end ? Date.parse(a.end) : aStart
  return aStart < end && aEnd > start
}

export function rescheduleRefusal(
  records: readonly CalendarEntry[],
  { end, isAllDay, record: entry, start }: CalendarReschedule,
): string | null {
  if (entry.completed) return 'Uma tarefa concluída não pode ser reagendada.'
  if (isAllDay || !entry.ownerId) return null
  const from = start.getTime()
  const to = end ? end.getTime() : from
  const clash = records.find(
    (other) =>
      other.id !== entry.id &&
      !other.allDay &&
      other.ownerId === entry.ownerId &&
      overlaps(other, from, to),
  )
  return clash
    ? `Conflito com “${clash.title}” na agenda do responsável.`
    : null
}

export function dialogSlotOf(
  slot: CalendarSlot | undefined,
  anchor: string,
  timeZone: string,
): RecordDialogCalendar1Slot {
  if (!slot) {
    const day = parseCalendarDateKey(anchor)
    if (!day) throw new RangeError(`Invalid calendar date: ${anchor}`)
    return recordDialogCalendarSlotFromCalendar({
      day,
      endMinutes: 600,
      startMinutes: 540,
    })
  }
  const start = toZonedDateTime(new Date(slot.start), timeZone)
  const end = toZonedDateTime(new Date(slot.end), timeZone)
  return recordDialogCalendarSlotFromCalendar({
    day: start.date,
    endMinutes: end.minutes,
    startMinutes: start.minutes,
  })
}

export const dialogPeopleOf = (
  owners: readonly CalendarPerson[],
): RecordDialogCalendarPerson[] =>
  owners.map(({ id, label }) => ({
    fallback: label
      .split(' ')
      .map((part) => part[0])
      .join('')
      .slice(0, 2),
    label,
    value: id,
  }))

const modalityByType: Record<
  RecordDialogCalendar1Values['eventType'],
  CalendarModality
> = {
  call: 'phone',
  meeting: 'in-person',
  video: 'video',
}

export const entryFromDialog = (
  id: string,
  values: RecordDialogCalendar1Values,
): CalendarEntry => ({
  allDay: values.allDay,
  calendar: values.calendar,
  end: values.end,
  id,
  kind: 'appointment',
  location: values.location || null,
  modality: modalityByType[values.eventType],
  ownerId: values.guestIds[0] ?? null,
  start: values.start,
  title: values.title,
})

const typeByModality: Record<
  CalendarModality,
  RecordDialogCalendar1Values['eventType']
> = {
  'in-person': 'meeting',
  phone: 'call',
  video: 'video',
}

export const dialogDraftOf = (
  entry: CalendarEntry,
): NonNullable<RecordDialogCalendar1Props['draft']> => ({
  calendar: entry.calendar ?? 'personal',
  eventType: entry.modality ? typeByModality[entry.modality] : 'meeting',
  guestIds: entry.ownerId ? [entry.ownerId] : [],
  location: entry.location ?? '',
  title: entry.title,
})

export const entrySlotOf = (entry: CalendarEntry): CalendarSlot => ({
  end:
    entry.end ??
    new Date(Date.parse(entry.start) + 60 * 60 * 1000).toISOString(),
  start: entry.start,
})

export const entryEditedBy = (
  entry: CalendarEntry,
  values: RecordDialogCalendar1Values,
): CalendarEntry => ({
  ...entry,
  ...entryFromDialog(entry.id, values),
  caption: entry.caption,
  completed: entry.completed,
  kind: entry.kind,
})

type CalendarState = Parameters<NonNullable<Calendar1Props['onStateChange']>>[0]

export type CalendarArrangement = Pick<
  CalendarState,
  'filters' | 'layout' | 'sort'
> &
  Partial<Pick<CalendarState, 'page' | 'pageSize'>>

const optionRank = (options: readonly string[], value?: string | null) => {
  const index = value ? options.indexOf(value) : -1
  return index === -1 ? options.length : index
}

const compareBy: Record<
  string,
  (a: CalendarEntry, b: CalendarEntry) => number
> = {
  kind: (a, b) =>
    optionRank(calendarKinds, a.kind) - optionRank(calendarKinds, b.kind),
  modality: (a, b) =>
    optionRank(calendarModalities, a.modality) -
    optionRank(calendarModalities, b.modality),
  title: (a, b) => a.title.localeCompare(b.title, 'pt-BR'),
  when: byStart,
}

const matches = (
  value: string | readonly string[] | undefined,
  candidate: string,
) => {
  if (value === undefined || value.length === 0) return true
  return (typeof value === 'string' ? [value] : value).includes(candidate)
}

export function arrangeEntries(
  entries: readonly CalendarEntry[],
  {
    filters,
    layout,
    sort,
  }: Pick<CalendarArrangement, 'filters' | 'layout' | 'sort'>,
): CalendarEntry[] {
  if (layout === 'calendar') return [...entries].sort(byStart)
  const filtered = entries.filter(
    (entry) =>
      matches(filters.kind, entry.kind) &&
      matches(filters.modality, entry.modality ?? 'none') &&
      matches(filters.owner, entry.ownerId ?? 'none') &&
      matches(filters.calendar, entry.calendar ?? 'none'),
  )
  const compare = sort ? compareBy[sort.id] : undefined
  if (!sort || !compare) return filtered.sort(byStart)
  const direction = sort.direction === 'asc' ? 1 : -1
  return filtered.sort((a, b) => compare(a, b) * direction || byStart(a, b))
}

export function pageOfEntries(
  entries: readonly CalendarEntry[],
  {
    layout,
    page,
    pageSize,
  }: Pick<CalendarArrangement, 'layout' | 'page' | 'pageSize'>,
): {
  pageCount: number
  pageSize: number
  records: CalendarEntry[]
  total: number
} {
  const size = pageSize ?? 10
  const pageCount = Math.max(1, Math.ceil(entries.length / size))
  if (layout === 'calendar')
    return {
      pageCount,
      pageSize: size,
      records: [...entries],
      total: entries.length,
    }
  const current = Math.min(Math.max(page ?? 1, 1), pageCount)
  return {
    pageCount,
    pageSize: size,
    records: entries.slice((current - 1) * size, current * size),
    total: entries.length,
  }
}
