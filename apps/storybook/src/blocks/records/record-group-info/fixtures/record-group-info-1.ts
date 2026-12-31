import { recordGroupInfo1Texts } from '@tc96/locales/pt-BR/blocks/records/record-group-info'
import { defineRecordGroup, type RecordGroupValue } from '@tc96/patterns'
import { avatarUrl } from '../../../../test-utils/avatar-url.ts'

export const infoSchema = defineRecordGroup({
  display: 'fields',
  fields: [
    {
      id: 'id',
      copyable: true,
      kind: 'text',
      label: recordGroupInfo1Texts.fields.id.label,
      readOnly: true,
    },
    {
      id: 'createdAt',
      kind: 'dateTime',
      label: recordGroupInfo1Texts.fields.createdAt.label,
      readOnly: true,
    },
    {
      id: 'updatedAt',
      kind: 'dateTime',
      label: recordGroupInfo1Texts.fields.updatedAt.label,
      readOnly: true,
    },
    {
      id: 'createdBy',
      kind: 'person',
      label: recordGroupInfo1Texts.fields.createdBy.label,
      readOnly: true,
    },
  ],
  labels: recordGroupInfo1Texts.labels,
  title: recordGroupInfo1Texts.title,
})

export const teamMembers = [
  {
    imageUrl: avatarUrl('Gabriel Melo'),
    label: 'Gabriel Melo',
    value: 'gabriel',
  },
  { imageUrl: avatarUrl('Ana Souza'), label: 'Ana Souza', value: 'ana' },
]

export const infoValue: RecordGroupValue<typeof infoSchema> = {
  id: '16',
  createdAt: '2026-11-23T01:34:00.000Z',
  createdBy: 'gabriel',
  updatedAt: '2026-12-05T15:23:00.000Z',
}
