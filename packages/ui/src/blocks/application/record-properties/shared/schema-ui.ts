import { enVocabularyLabels } from '@tc96/ui/lib/vocabulary'
import { defineRecordProperties } from '@tc96/ui/patterns/properties/core'

const { priority, property, status } = enVocabularyLabels

export const defaultRecordPropertiesSchema = defineRecordProperties({
  properties: [
    {
      icon: 'status',
      id: 'status',
      kind: 'select',
      label: property.status,
      options: [
        {
          appearance: { kind: 'status', value: 'todo' },
          label: status.todo,
          value: 'todo',
        },
        {
          appearance: { kind: 'status', value: 'in-progress' },
          label: status['in-progress'],
          value: 'in-progress',
        },
        {
          appearance: { kind: 'status', value: 'done' },
          label: status.done,
          value: 'done',
        },
      ],
    },
    {
      icon: 'priority',
      id: 'priority',
      kind: 'select',
      label: property.priority,
      options: [
        {
          appearance: { kind: 'priority', value: 'urgent' },
          label: priority.urgent,
          value: 'urgent',
        },
        {
          appearance: { kind: 'priority', value: 'high' },
          label: priority.high,
          value: 'high',
        },
        {
          appearance: { kind: 'priority', value: 'medium' },
          label: priority.medium,
          value: 'medium',
        },
        {
          appearance: { kind: 'priority', value: 'low' },
          label: priority.low,
          value: 'low',
        },
      ],
    },
    { icon: 'type', id: 'type', kind: 'select', label: property.type },
    { icon: 'person', id: 'owner', kind: 'person', label: property.owner },
    {
      display: 'count',
      icon: 'tags',
      id: 'tags',
      kind: 'tags',
      label: property.tags,
    },
    { icon: 'date', id: 'dueDate', kind: 'date', label: property.dueDate },
    {
      icon: 'schedule',
      id: 'createdAt',
      kind: 'date',
      label: property.createdAt,
      readOnly: true,
    },
  ],
})

export type DefaultRecordPropertiesSchema = typeof defaultRecordPropertiesSchema
