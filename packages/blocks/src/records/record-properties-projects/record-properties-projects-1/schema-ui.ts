import { propertyLabels } from '@tc96/primitives/lib/vocabulary'
import { defineRecordProperties } from '@tc96/patterns/properties/core'
import {
  prioritySchemaOptions,
  statusSchemaOptions,
} from '../../shared/record-properties/options'

export const recordPropertiesProjects1Schema = defineRecordProperties({
  properties: [
    {
      icon: 'status',
      id: 'status',
      kind: 'select',
      label: propertyLabels.status,
      options: statusSchemaOptions([
        'backlog',
        'todo',
        'in-progress',
        'in-review',
        'done',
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
      display: 'stack',
      icon: 'meeting',
      id: 'members',
      kind: 'people',
      label: 'Members',
    },
    { icon: 'due', id: 'dueDate', kind: 'date', label: propertyLabels.dueDate },
    {
      display: 'count',
      icon: 'tags',
      id: 'tags',
      kind: 'tags',
      label: propertyLabels.tags,
    },
  ],
})

export type RecordPropertiesProjects1Schema =
  typeof recordPropertiesProjects1Schema
