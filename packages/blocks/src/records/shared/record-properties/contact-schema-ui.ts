import { defineRecordProperties } from '@tc96/patterns/properties/core'
import { propertyLabels } from '@tc96/primitives/lib/vocabulary'

export const contactRecordPropertiesSchema = defineRecordProperties({
  properties: [
    {
      copyable: true,
      icon: 'phone',
      id: 'phone',
      kind: 'phone',
      label: propertyLabels.phone,
    },
    {
      copyable: true,
      icon: 'email',
      id: 'email',
      kind: 'email',
      label: propertyLabels.email,
    },
    {
      allowEmpty: true,
      icon: 'company',
      id: 'company',
      kind: 'select',
      label: propertyLabels.company,
      placeholder: 'No linked company',
      searchable: true,
    },
    {
      copyable: true,
      icon: 'number',
      id: 'taxId',
      kind: 'text',
      label: propertyLabels.taxId,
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
