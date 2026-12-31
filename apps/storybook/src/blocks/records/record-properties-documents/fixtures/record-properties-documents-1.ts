import { recordPropertiesDocuments1Texts } from '@tc96/locales/pt-BR/blocks/records/record-properties-documents'
import {
  defineRecordProperties,
  type RecordPropertiesValue,
} from '@tc96/patterns'
import { avatarUrl } from '../../../../test-utils/avatar-url.ts'

export const noteSchema = defineRecordProperties({
  properties: [
    {
      id: 'owner',
      icon: 'person',
      kind: 'person',
      label: recordPropertiesDocuments1Texts.properties.owner.label,
    },
    {
      id: 'tags',
      display: 'count',
      icon: 'tags',
      kind: 'tags',
      label: recordPropertiesDocuments1Texts.properties.tags.label,
    },
    {
      id: 'createdAt',
      icon: 'schedule',
      kind: 'date',
      label: recordPropertiesDocuments1Texts.properties.createdAt.label,
      readOnly: true,
    },
    {
      id: 'updatedAt',
      icon: 'schedule',
      kind: 'date',
      label: recordPropertiesDocuments1Texts.properties.updatedAt.label,
      readOnly: true,
    },
  ],
})

const teamMembers = [
  {
    imageUrl: avatarUrl('Gabriel Melo'),
    label: 'Gabriel Melo',
    value: 'gabriel',
  },
  { imageUrl: avatarUrl('Ana Souza'), label: 'Ana Souza', value: 'ana' },
]

export const noteOptions = {
  owner: teamMembers,
  tags: [
    { label: 'Cliente', value: 'client' },
    { label: 'Interno', value: 'internal' },
    { label: 'Urgente', value: 'urgent' },
  ],
}

export const noteValue: RecordPropertiesValue<typeof noteSchema> = {
  createdAt: '2026-12-01',
  owner: 'gabriel',
  tags: ['internal'],
  updatedAt: '2026-12-05',
}
