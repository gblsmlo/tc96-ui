import { defineRecordGroup } from '@tc96/patterns/records/record-group/core'

export const associationsRecordGroupSchema = defineRecordGroup({
  add: {
    items: [
      { icon: 'person', id: 'contact', label: 'Contact' },
      { icon: 'task', id: 'task', label: 'Task' },
      { icon: 'schedule', id: 'appointment', label: 'Appointment' },
    ],
  },
  display: 'list',
  icon: 'link',
  iconVariant: 'plain',
  labels: {
    add: 'New association',
    empty: 'No associations yet',
    loading: 'Loading associations',
  },
  sections: [
    { collapsible: false, count: false, id: 'contacts', label: 'Contacts' },
    { collapsible: false, count: false, id: 'tasks', label: 'Tasks' },
    {
      collapsible: false,
      count: false,
      id: 'appointments',
      label: 'Appointments',
    },
  ],
  title: 'Associations',
})
