import { defineRecordProperties } from '@tc96/patterns/properties/core'
import { propertyLabels } from '@tc96/primitives/lib/vocabulary'
import {
  documentsSchema,
  recordInfoSchema,
  recordSingleActivitySchema,
} from '../../shared/record-single/schemas'
import {
  prioritySchemaOptions,
  statusSchemaOptions,
} from '../../shared/record-properties/options'

export const recordSingleTasks1Schemas = {
  activity: recordSingleActivitySchema,
  groups: { documents: documentsSchema, record: recordInfoSchema },
  properties: defineRecordProperties({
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
  }),
}

export type RecordSingleTasks1Schemas = typeof recordSingleTasks1Schemas
