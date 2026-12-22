import type {
  RecordDialogCalendar1Slot,
  RecordDialogCalendarPerson,
} from '@tc96/blocks/application/record-dialog/calendar/record-dialog-calendar-1'

export const recordDialogCalendarPeople: readonly RecordDialogCalendarPerson[] =
  [
    { fallback: 'AS', label: 'Ana Souza', value: 'ana' },
    { fallback: 'BL', label: 'Bruno Lima', value: 'bruno' },
    { fallback: 'CM', label: 'Carla Mendes', value: 'carla' },
  ]

export const recordDialogCalendarSlot: RecordDialogCalendar1Slot = {
  date: '2026-10-14T12:00:00.000Z',
  end: '10:00',
  start: '09:00',
}
