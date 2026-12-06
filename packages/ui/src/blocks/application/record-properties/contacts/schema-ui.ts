import { propertyLabels } from '@tc96/ui/lib/vocabulary'
import { defineRecordProperties } from '@tc96/ui/patterns/properties/core'

export const contactsRecordPropertiesSchema = defineRecordProperties({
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

export type ContactsRecordPropertiesSchema =
  typeof contactsRecordPropertiesSchema
