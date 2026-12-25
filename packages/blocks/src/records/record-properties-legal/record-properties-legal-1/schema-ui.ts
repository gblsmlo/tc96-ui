import { propertyLabels } from '@tc96/primitives/lib/vocabulary'
import { defineRecordProperties } from '@tc96/patterns/properties/core'

export const recordPropertiesLegal1Schema = defineRecordProperties({
  properties: [
    {
      copyable: true,
      icon: 'case',
      id: 'lawsuit',
      kind: 'text',
      label: propertyLabels.lawsuit,
    },
    {
      icon: 'client',
      id: 'client',
      kind: 'person',
      label: propertyLabels.client,
    },
    {
      icon: 'phase',
      id: 'phase',
      kind: 'select',
      label: propertyLabels.phase,
    },
    {
      icon: 'person',
      id: 'owner',
      kind: 'person',
      label: propertyLabels.owner,
    },
    { icon: 'due', id: 'dueDate', kind: 'date', label: propertyLabels.dueDate },
    {
      display: 'count',
      icon: 'tags',
      id: 'tags',
      kind: 'tags',
      label: propertyLabels.tags,
    },
  ],
})

export type RecordPropertiesLegal1Schema = typeof recordPropertiesLegal1Schema
