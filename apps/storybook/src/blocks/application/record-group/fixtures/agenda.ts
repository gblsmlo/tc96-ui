import type {
  RecordGroup1LabelsOverride,
  RecordGroup1Value,
} from '@tc96/ui/blocks/application/record-group/record-group-1'
import { ptBRPropertyLabels } from '../../../../patterns/properties/properties-labels.ts'

export const taskSchedule: RecordGroup1Value = {
  due: '2026-11-28T12:00:00.000Z',
  schedule: {
    allDay: false,
    endTime: '01:00',
    frequency: null,
    from: new Date(2026, 10, 24),
    reminders: ['10', '60'],
    startTime: '00:00',
    until: null,
  },
}

export const agendaLabels: RecordGroup1LabelsOverride = {
  date: ptBRPropertyLabels.date,
  fields: {
    due: 'Vencimento',
    reminders: 'Lembretes',
    repeat: 'Repetição',
    start: 'Início',
  },
  reminderCount: (count) => {
    if (count === 0) return 'Sem lembretes'
    return count === 1 ? '1 lembrete' : `${count} lembretes`
  },
  schedule: ptBRPropertyLabels.schedule,
  select: ptBRPropertyLabels.select,
  tagPicker: ptBRPropertyLabels.tags,
  title: 'Agenda',
}
