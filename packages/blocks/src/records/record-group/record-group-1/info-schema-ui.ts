import { propertyLabels } from '@tc96/primitives/lib/vocabulary'
import { defineRecordGroup } from '@tc96/patterns/record-group/core'

export const recordGroup1InfoSchema = defineRecordGroup({
  display: 'fields',
  fields: [
    {
      copyable: true,
      id: 'id',
      kind: 'text',
      label: propertyLabels.id,
      readOnly: true,
    },
    { id: 'createdAt', kind: 'dateTime', label: propertyLabels.createdAt },
    { id: 'updatedAt', kind: 'dateTime', label: 'Updated' },
    { id: 'createdBy', kind: 'person', label: 'Created by', readOnly: true },
  ],
  labels: { loading: 'Loading record' },
  title: 'Record',
})

export type RecordGroup1InfoSchema = typeof recordGroup1InfoSchema
