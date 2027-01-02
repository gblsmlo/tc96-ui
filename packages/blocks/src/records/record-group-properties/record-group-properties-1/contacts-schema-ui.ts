import { propertyLabels } from '@tc96/primitives/lib/vocabulary'
import { defineRecordGroup } from '@tc96/patterns/records/record-group/core'

export const recordGroupProperties1ContactsSchema = defineRecordGroup({
  display: 'fields',
  fields: [
    { icon: 'client', id: 'company', kind: 'text', label: 'Company' },
    {
      copyable: true,
      icon: 'email',
      id: 'email',
      kind: 'text',
      label: 'Email',
    },
    {
      copyable: true,
      icon: 'phone',
      id: 'phone',
      kind: 'text',
      label: 'Phone',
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
  labels: { loading: 'Loading properties' },
  title: 'Properties',
})

export type RecordGroupProperties1ContactsSchema =
  typeof recordGroupProperties1ContactsSchema
