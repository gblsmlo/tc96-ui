import { propertyLabels, stateLabels } from '@tc96/primitives/lib/vocabulary'
import { defineRecordGroup } from '@tc96/patterns/record-group/core'

export const recordGroup2LeadSchema = defineRecordGroup({
  display: 'list',
  filters: [
    {
      allLabel: 'All statuses',
      id: 'status',
      label: propertyLabels.status,
      options: [
        { label: stateLabels.open, value: 'open' },
        { label: stateLabels.won, value: 'won' },
        { label: stateLabels.lost, value: 'lost' },
      ],
    },
  ],
  icon: 'client',
  labels: {
    add: 'New lead',
    empty: 'No leads yet',
    loading: 'Loading leads',
  },
  sortOptions: [
    { label: 'Newest', value: 'recent' },
    { label: 'Name', value: 'name' },
  ],
  title: 'Leads',
})

export type RecordGroup2LeadSchema = typeof recordGroup2LeadSchema
