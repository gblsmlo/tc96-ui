import { propertyLabels } from '@tc96/primitives/lib/vocabulary'
import { defineRecordGroup } from '@tc96/patterns/record-group/core'

export const recordGroup1IndicatorsSchema = defineRecordGroup({
  display: 'fields',
  fields: [
    { icon: 'status', id: 'risk', kind: 'badge', label: 'Risk' },
    { icon: 'due', id: 'sla', kind: 'badge', label: 'SLA' },
    { icon: 'phase', id: 'health', kind: 'badge', label: 'Health' },
    {
      icon: 'priority',
      id: 'priority',
      kind: 'badge',
      label: propertyLabels.priority,
    },
  ],
  labels: { empty: 'No signals yet', loading: 'Loading signals' },
  title: 'Signals',
})

export type RecordGroup1IndicatorsSchema = typeof recordGroup1IndicatorsSchema
