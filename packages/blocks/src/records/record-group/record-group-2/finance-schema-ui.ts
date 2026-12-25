import { propertyLabels, stateLabels } from '@tc96/primitives/lib/vocabulary'
import { defineRecordGroup } from '@tc96/patterns/record-group/core'

export const recordGroup2FinanceSchema = defineRecordGroup({
  actions: [
    { icon: 'pay', id: 'pay', label: 'Record payment' },
    { icon: 'edit', id: 'edit', label: 'Edit' },
    { destructive: true, icon: 'remove', id: 'remove', label: 'Delete' },
  ],
  display: 'list',
  filters: [
    {
      allLabel: 'All statuses',
      id: 'status',
      label: propertyLabels.status,
      options: [
        { label: 'Upcoming', value: 'pending' },
        { label: stateLabels.overdue, value: 'overdue' },
        { label: stateLabels.paid, value: 'paid' },
      ],
    },
  ],
  icon: 'amount',
  labels: {
    add: 'New entry',
    empty: 'No entries yet',
    loading: 'Loading entries',
  },
  title: 'Entries',
})

export type RecordGroup2FinanceSchema = typeof recordGroup2FinanceSchema
