import { recordSingleLegal2Texts } from '@tc96/locales/pt-BR/blocks/records/record-single-legal'
import { type ActivityPersonActor, defineRecordGroup } from '@tc96/patterns'
import { avatarUrl } from '../../../../test-utils/avatar-url.ts'

const pageGroupTexts = recordSingleLegal2Texts.groups

export const team = [
  {
    imageUrl: avatarUrl('Marina Costa'),
    label: 'Marina Costa',
    value: 'marina',
  },
  { imageUrl: avatarUrl('Bruno Lima'), label: 'Bruno Lima', value: 'bruno' },
]

export const marina: ActivityPersonActor = {
  id: 'marina',
  imageUrl: avatarUrl('Marina Costa'),
  kind: 'person',
  label: 'Marina Costa',
}

export const bruno: ActivityPersonActor = {
  id: 'bruno',
  imageUrl: avatarUrl('Bruno Lima'),
  kind: 'person',
  label: 'Bruno Lima',
}

export const documentsSchema = defineRecordGroup({
  add: {},
  display: 'list',
  icon: 'document',
  iconVariant: 'plain',
  labels: pageGroupTexts.documents.labels,
  title: pageGroupTexts.documents.title,
})

export const recordSchema = defineRecordGroup({
  display: 'fields',
  fields: [
    {
      id: 'createdAt',
      kind: 'dateTime',
      label: pageGroupTexts.record.fields.createdAt.label,
      readOnly: true,
    },
    {
      id: 'updatedAt',
      kind: 'dateTime',
      label: pageGroupTexts.record.fields.updatedAt.label,
      readOnly: true,
    },
    {
      id: 'createdBy',
      kind: 'person',
      label: pageGroupTexts.record.fields.createdBy.label,
      readOnly: true,
    },
  ],
  labels: pageGroupTexts.record.labels,
  title: pageGroupTexts.record.title,
})

export const recordOptions = { createdBy: team }

export const activityNow = new Date('2026-11-18T14:00:00.000Z')

export const activityViewer = marina

export const activityPeople = [marina, bruno]

export const activityMentions = [
  { id: bruno.id, kind: 'person', label: bruno.label },
]
