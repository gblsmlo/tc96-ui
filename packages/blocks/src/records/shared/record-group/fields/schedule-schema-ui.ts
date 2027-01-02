import {
  emptyValueLabels,
  propertyLabels,
} from '@tc96/primitives/lib/vocabulary'
import { defineRecordGroup } from '@tc96/patterns/records/record-group/core'

const empty = emptyValueLabels.display

export const scheduleRecordGroupSchema = defineRecordGroup({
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
      label: 'Repeat',
      placeholder: empty('Repeat'),
      options: [
        { label: 'Does not repeat', value: 'none' },
        { label: 'Every day', value: 'daily' },
        { label: 'Every week', value: 'weekly' },
        { label: 'Every month', value: 'monthly' },
      ],
      valueIcon: 'repeat',
    },
    {
      countLabel: { one: '{count} reminder', other: '{count} reminders' },
      display: 'count',
      id: 'reminders',
      kind: 'tags',
      label: 'Reminders',
      placeholder: empty('Reminders'),
      options: [
        { label: '10 minutes before', value: '10' },
        { label: '30 minutes before', value: '30' },
        { label: '1 hour before', value: '60' },
        { label: '1 day before', value: '1440' },
      ],
      valueIcon: 'reminders',
    },
  ],
  labels: { loading: 'Loading schedule' },
  title: 'Calendar',
})

export type ScheduleRecordGroupSchema = typeof scheduleRecordGroupSchema
