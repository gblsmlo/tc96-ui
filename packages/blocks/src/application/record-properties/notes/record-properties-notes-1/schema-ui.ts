import { propertyLabels } from '@tc96/primitives/lib/vocabulary'
import { defineRecordProperties } from '@tc96/patterns/properties/core'

export const recordPropertiesNotes1Schema = defineRecordProperties({
  properties: [
    { icon: 'person', id: 'owner', kind: 'person', label: 'Autor' },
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
      label: 'Atualizado em',
      readOnly: true,
    },
  ],
})

export type RecordPropertiesNotes1Schema = typeof recordPropertiesNotes1Schema
