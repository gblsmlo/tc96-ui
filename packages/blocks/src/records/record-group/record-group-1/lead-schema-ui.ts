import {
  emptyValueLabels,
  priorityLabels,
} from '@tc96/primitives/lib/vocabulary'
import { defineRecordGroup } from '@tc96/patterns/record-group/core'

const empty = emptyValueLabels.display

export const recordGroup1LeadSchema = defineRecordGroup({
  display: 'fields',
  fields: [
    {
      icon: 'category',
      id: 'interest',
      kind: 'select',
      label: 'Interest',
      placeholder: empty('Interest'),
      options: [
        { label: 'Bank contract review', value: 'banking' },
        { label: 'Family', value: 'family' },
        { label: 'Labor', value: 'labor' },
      ],
    },
    {
      icon: 'priority',
      id: 'urgency',
      kind: 'select',
      label: 'Urgency',
      placeholder: empty('Urgency'),
      options: [
        {
          appearance: { kind: 'priority', value: 'urgent' },
          label: priorityLabels.urgent,
          value: 'urgent',
        },
        {
          appearance: { kind: 'priority', value: 'high' },
          label: priorityLabels.high,
          value: 'high',
        },
        {
          appearance: { kind: 'priority', value: 'medium' },
          label: priorityLabels.medium,
          value: 'medium',
        },
        {
          appearance: { kind: 'priority', value: 'low' },
          label: priorityLabels.low,
          value: 'low',
        },
      ],
    },
  ],
  labels: { empty: 'No stage data yet', loading: 'Loading stage' },
  title: 'New Lead',
})

export type RecordGroup1LeadSchema = typeof recordGroup1LeadSchema
