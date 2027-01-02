import { propertyLabels } from '@tc96/primitives/lib/vocabulary'
import { defineRecordGroup } from '@tc96/patterns/records/record-group/core'

export const infoRecordGroupSchema = defineRecordGroup({
  display: 'fields',
  fields: [
    {
      copyable: true,
      id: 'id',
      kind: 'text',
      label: propertyLabels.id,
      readOnly: true,
    },
    {
      id: 'createdAt',
      kind: 'dateTime',
      label: propertyLabels.createdAt,
      readOnly: true,
    },
    { id: 'updatedAt', kind: 'dateTime', label: 'Updated', readOnly: true },
    { id: 'createdBy', kind: 'person', label: 'Created by', readOnly: true },
  ],
  labels: { loading: 'Loading record' },
  title: 'Record',
})

export type InfoRecordGroupSchema = typeof infoRecordGroupSchema
