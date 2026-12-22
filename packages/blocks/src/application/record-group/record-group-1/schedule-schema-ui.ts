import {
  emptyValueLabels,
  propertyLabels,
} from '@tc96/primitives/lib/vocabulary'
import { defineRecordGroup } from '@tc96/patterns/record-group/core'

const empty = emptyValueLabels.display

export const recordGroup1ScheduleSchema = defineRecordGroup({
  display: 'fields',
  fields: [
    { id: 'start', kind: 'schedule', label: propertyLabels.start },
    {
      id: 'due',
      kind: 'date',
      label: propertyLabels.due,
      placeholder: empty(propertyLabels.due),
    },
    {
      id: 'repeat',
      kind: 'select',
      label: 'Repetição',
      placeholder: empty('Repetição'),
      options: [
        { label: 'Não repete', value: 'none' },
        { label: 'Todo dia', value: 'daily' },
        { label: 'Toda semana', value: 'weekly' },
        { label: 'Todo mês', value: 'monthly' },
      ],
    },
    {
      countLabel: { one: '{count} lembrete', other: '{count} lembretes' },
      display: 'count',
      id: 'reminders',
      kind: 'tags',
      label: 'Lembretes',
      placeholder: empty('Lembretes'),
      options: [
        { label: '10 minutos antes', value: '10' },
        { label: '30 minutos antes', value: '30' },
        { label: '1 hora antes', value: '60' },
        { label: '1 dia antes', value: '1440' },
      ],
    },
  ],
  labels: { loading: 'Carregando agenda' },
  title: 'Agenda',
})

export type RecordGroup1ScheduleSchema = typeof recordGroup1ScheduleSchema
