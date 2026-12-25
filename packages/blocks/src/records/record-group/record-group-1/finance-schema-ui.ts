import { propertyLabels } from '@tc96/primitives/lib/vocabulary'
import { defineRecordGroup } from '@tc96/patterns/record-group/core'

export const recordGroup1FinanceSchema = defineRecordGroup({
  align: 'between',
  display: 'fields',
  fields: [
    { id: 'contracted', kind: 'text', label: 'Contracted' },
    { id: 'received', kind: 'text', label: 'Received' },
    { id: 'receivable', kind: 'text', label: 'Receivable' },
    { id: 'standing', kind: 'badge', label: propertyLabels.status },
  ],
  labels: { empty: 'No amounts yet', loading: 'Loading amounts' },
  title: 'Fees',
})

export type RecordGroup1FinanceSchema = typeof recordGroup1FinanceSchema
