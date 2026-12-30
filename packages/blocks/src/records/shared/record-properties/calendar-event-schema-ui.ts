import { defineRecordProperties } from '@tc96/patterns/properties/core'
import { propertyLabels } from '@tc96/primitives/lib/vocabulary'

export const calendarEventModality = {
  icon: 'meeting',
  id: 'modality',
  kind: 'select',
  label: 'Format',
  options: [
    { icon: 'location', label: 'On-site', value: 'in-person' },
    { icon: 'video', label: 'Video call', value: 'video' },
    { icon: 'phone', label: 'Phone', value: 'phone' },
  ],
} as const

export const calendarEventAttendees = {
  display: 'stack',
  icon: 'meeting',
  id: 'attendees',
  kind: 'people',
  label: 'Participants',
} as const

export const calendarEventOwner = {
  icon: 'person',
  id: 'owner',
  kind: 'person',
  label: propertyLabels.owner,
} as const

export const calendarEventLocation = {
  copyable: true,
  icon: 'location',
  id: 'location',
  kind: 'text',
  label: propertyLabels.location,
} as const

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
    calendarEventModality,
    {
      calendarDay: true,
      icon: 'date',
      id: 'date',
      kind: 'date',
      label: propertyLabels.schedule,
    },
    calendarEventOwner,
    calendarEventAttendees,
    calendarEventLocation,
  ],
})
