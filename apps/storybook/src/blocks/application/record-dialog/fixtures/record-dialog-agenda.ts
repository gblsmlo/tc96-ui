import type {
  RecordDialogAgenda1Slot,
  RecordDialogAgendaPerson,
} from '@tc96/blocks/application/record-dialog/record-dialog-agenda-1'

export const recordDialogAgendaPeople: readonly RecordDialogAgendaPerson[] = [
  { fallback: 'AS', label: 'Ana Souza', value: 'ana' },
  { fallback: 'BL', label: 'Bruno Lima', value: 'bruno' },
  { fallback: 'CM', label: 'Carla Mendes', value: 'carla' },
]

export const recordDialogAgendaSlot: RecordDialogAgenda1Slot = {
  date: '2026-10-14T12:00:00.000Z',
  end: '10:00',
  start: '09:00',
}
