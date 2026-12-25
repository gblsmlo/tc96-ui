import { propertyLabels } from '@tc96/primitives/lib/vocabulary'
import { defineRecordProperties } from '@tc96/patterns/properties/core'

export const recordPropertiesDocuments1Schema = defineRecordProperties({
  properties: [
    { icon: 'person', id: 'owner', kind: 'person', label: 'Author' },
    {
      display: 'count',
      icon: 'tags',
      id: 'tags',
      kind: 'tags',
      label: propertyLabels.tags,
    },
    {
      icon: 'schedule',
      id: 'createdAt',
      kind: 'date',
      label: propertyLabels.createdAt,
      readOnly: true,
    },
    {
      icon: 'schedule',
      id: 'updatedAt',
      kind: 'date',
      label: 'Updated',
      readOnly: true,
    },
  ],
})

export type RecordPropertiesDocuments1Schema =
  typeof recordPropertiesDocuments1Schema
