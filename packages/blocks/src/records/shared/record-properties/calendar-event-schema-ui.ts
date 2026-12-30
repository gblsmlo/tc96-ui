import { defineRecordProperties } from '@tc96/patterns/properties/core'
import { propertyLabels } from '@tc96/primitives/lib/vocabulary'

export const calendarEventRecordPropertiesSchema = defineRecordProperties({
  properties: [
    {
      icon: 'type',
      id: 'kind',
      kind: 'select',
      label: propertyLabels.type,
      options: [
        { icon: 'schedule', label: 'Appointment', value: 'appointment' },
        { icon: 'date', label: 'Task', value: 'task' },
        { icon: 'due', label: 'Due date', value: 'due' },
        { icon: 'due', label: propertyLabels.dueDate, value: 'deadline' },
      ],
    },
    {
      icon: 'meeting',
      id: 'modality',
      kind: 'select',
      label: 'Format',
      options: [
        { icon: 'location', label: 'On-site', value: 'in-person' },
        { icon: 'video', label: 'Video call', value: 'video' },
        { icon: 'phone', label: 'Phone', value: 'phone' },
      ],
    },
    {
      calendarDay: true,
      icon: 'date',
      id: 'date',
      kind: 'date',
      label: propertyLabels.schedule,
    },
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
      label: 'Participants',
    },
    {
      copyable: true,
      icon: 'location',
      id: 'location',
      kind: 'text',
      label: propertyLabels.location,
    },
  ],
})
