import {
  type RecordDialogAgenda1Slot,
  type RecordDialogAgenda1Values,
  type RecordDialogAgendaPerson,
  recordDialogAgendaSlotFromCalendar,
} from '@tc96/blocks/application/record-dialog/record-dialog-agenda-1'
import type {
  AgendaEntry,
  AgendaModality,
  AgendaPerson,
  AgendaReschedule,
  AgendaSlot,
} from '@tc96/blocks/data/agenda'
import { parseCalendarDateKey } from '@tc96/core/helpers/calendar-date'
import { toZonedDateTime } from '@tc96/core/helpers/zoned-date-time'

export const agendaLatency = { load: 400, save: 500 }

export const wait = (ms: number) =>
  new Promise<void>((resolve) => setTimeout(resolve, ms))

export const byStart = (a: AgendaEntry, b: AgendaEntry) =>
  Date.parse(a.start) - Date.parse(b.start)

const overlaps = (a: AgendaEntry, start: number, end: number) => {
  const aStart = Date.parse(a.start)
  const aEnd = a.end ? Date.parse(a.end) : aStart
  return aStart < end && aEnd > start
}

export function rescheduleRefusal(
  records: readonly AgendaEntry[],
  { end, isAllDay, record: entry, start }: AgendaReschedule,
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
  slot: AgendaSlot | undefined,
  anchor: string,
  timeZone: string,
): RecordDialogAgenda1Slot {
  if (!slot) {
    const day = parseCalendarDateKey(anchor)
    if (!day) throw new RangeError(`Invalid calendar date: ${anchor}`)
    return recordDialogAgendaSlotFromCalendar({
      day,
      endMinutes: 600,
      startMinutes: 540,
    })
  }
  const start = toZonedDateTime(new Date(slot.start), timeZone)
  const end = toZonedDateTime(new Date(slot.end), timeZone)
  return recordDialogAgendaSlotFromCalendar({
    day: start.date,
    endMinutes: end.minutes,
    startMinutes: start.minutes,
  })
}

export const dialogPeopleOf = (
  owners: readonly AgendaPerson[],
): RecordDialogAgendaPerson[] =>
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
  RecordDialogAgenda1Values['eventType'],
  AgendaModality
> = {
  call: 'phone',
  meeting: 'in-person',
  video: 'video',
}

export const entryFromDialog = (
  id: string,
  values: RecordDialogAgenda1Values,
): AgendaEntry => ({
  allDay: values.allDay,
  end: values.end,
  id,
  kind: 'appointment',
  location: values.location || null,
  modality: modalityByType[values.eventType],
  ownerId: values.guestIds[0] ?? null,
  start: values.start,
  title: values.title,
})
