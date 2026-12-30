import { defineRecordProperties } from '@tc96/patterns/properties/core'
import { propertyLabels } from '@tc96/primitives/lib/vocabulary'

export const leadRecordPropertiesSchema = defineRecordProperties({
  properties: [
    {
      icon: 'phase',
      id: 'stage',
      kind: 'select',
      label: propertyLabels.stage,
    },
    {
      icon: 'person',
      id: 'owner',
      kind: 'person',
      label: propertyLabels.owner,
    },
    {
      copyable: true,
      icon: 'phone',
      id: 'phone',
      kind: 'phone',
      label: propertyLabels.phone,
    },
    {
      currency: 'USD',
      icon: 'amount',
      id: 'amount',
      kind: 'money',
      label: propertyLabels.amount,
    },
    {
      icon: 'link',
      id: 'source',
      kind: 'select',
      label: propertyLabels.source,
    },
    {
      icon: 'tags',
      display: 'count',
      id: 'tags',
      kind: 'tags',
      label: propertyLabels.tags,
    },
  ],
})
