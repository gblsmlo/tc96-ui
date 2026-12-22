import { defineRecordProperties } from '@tc96/patterns/properties/core'
import { propertyLabels } from '@tc96/primitives/lib/vocabulary'

export const recordPropertiesCalendar1Schema = defineRecordProperties({
  properties: [
    {
      icon: 'type',
      id: 'kind',
      kind: 'select',
      label: propertyLabels.type,
      options: [
        { icon: 'schedule', label: 'Compromisso', value: 'appointment' },
        { icon: 'date', label: 'Tarefa', value: 'task' },
        { icon: 'due', label: 'Vencimento', value: 'due' },
        { icon: 'due', label: propertyLabels.dueDate, value: 'deadline' },
      ],
    },
    {
      icon: 'meeting',
      id: 'modality',
      kind: 'select',
      label: 'Modalidade',
      options: [
        { icon: 'location', label: 'Presencial', value: 'in-person' },
        { icon: 'video', label: 'Videochamada', value: 'video' },
        { icon: 'phone', label: 'Telefone', value: 'phone' },
      ],
    },
    { icon: 'date', id: 'date', kind: 'date', label: 'Data' },
    {
      icon: 'person',
      id: 'owner',
      kind: 'person',
      label: propertyLabels.owner,
    },
    {
      display: 'stack',
      icon: 'meeting',
      id: 'attendees',
      kind: 'people',
      label: 'Participantes',
    },
    { icon: 'location', id: 'location', kind: 'text', label: 'Local' },
  ],
})

export type RecordPropertiesCalendar1Schema =
  typeof recordPropertiesCalendar1Schema
