import { defineRecordProperties } from '@tc96/patterns/properties/core'
import { propertyLabels } from '@tc96/primitives/lib/vocabulary'
import { prioritySchemaOptions, statusSchemaOptions } from './options'

export const taskRecordPropertiesSchema = defineRecordProperties({
  properties: [
    {
      icon: 'status',
      id: 'status',
      kind: 'select',
      label: propertyLabels.status,
      options: statusSchemaOptions([
        'todo',
        'in-progress',
        'in-review',
        'done',
        'canceled',
      ]),
    },
    {
      icon: 'priority',
      id: 'priority',
      kind: 'select',
      label: propertyLabels.priority,
      options: prioritySchemaOptions(['urgent', 'high', 'medium', 'low']),
    },
    {
      icon: 'person',
      id: 'owner',
      kind: 'person',
      label: propertyLabels.owner,
    },
    {
      calendarDay: true,
      icon: 'due',
      id: 'dueDate',
      kind: 'date',
      label: propertyLabels.dueDate,
    },
  ],
})
