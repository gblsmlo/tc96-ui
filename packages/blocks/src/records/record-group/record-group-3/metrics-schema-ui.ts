import { defineRecordGroup } from '@tc96/patterns/record-group/core'

export const recordGroup3MetricsSchema = defineRecordGroup({
  display: 'metrics',
  metrics: [
    { icon: 'client', id: 'leads', label: 'Leads' },
    { icon: 'phase', id: 'conversion', label: 'Conversion' },
    { icon: 'status', id: 'success', label: 'Success' },
    { icon: 'amount', id: 'revenue', label: 'Revenue' },
  ],
  labels: {
    empty: 'No indicators yet',
    loading: 'Loading indicators',
  },
  title: 'Indicators',
})

export type RecordGroup3MetricsSchema = typeof recordGroup3MetricsSchema
