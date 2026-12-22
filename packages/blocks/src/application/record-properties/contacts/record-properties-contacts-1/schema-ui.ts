import { propertyLabels } from '@tc96/primitives/lib/vocabulary'
import { defineRecordProperties } from '@tc96/patterns/properties/core'

export const recordPropertiesContacts1Schema = defineRecordProperties({
  properties: [
    { icon: 'client', id: 'company', kind: 'text', label: 'Empresa' },
    {
      copyable: true,
      icon: 'email',
      id: 'email',
      kind: 'text',
      label: 'E-mail',
    },
    {
      copyable: true,
      icon: 'phone',
      id: 'phone',
      kind: 'text',
      label: 'Telefone',
    },
    {
      icon: 'person',
      id: 'owner',
      kind: 'person',
      label: propertyLabels.owner,
    },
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
  ],
})

export type RecordPropertiesContacts1Schema =
  typeof recordPropertiesContacts1Schema
