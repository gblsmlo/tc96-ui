import { LinkIcon } from '@phosphor-icons/react'
import { recordSingleLabels } from '@tc96/locales/pt-BR/blocks/records/shared/record-single'
import { recordSingleCrm2Texts } from '@tc96/locales/pt-BR/blocks/records/record-single-crm'
import {
  type ActivityPersonActor,
  type RecordGroupListItem,
  defineActivity,
  defineRecordGroup,
} from '@tc96/patterns'
import { avatarUrl } from '../../../../test-utils/avatar-url.ts'

const pageActivityTexts = recordSingleCrm2Texts.activity
const pageGroupTexts = recordSingleCrm2Texts.groups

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

export const opportunitiesSchema = defineRecordGroup({
  add: {},
  display: 'list',
  icon: 'amount',
  iconVariant: 'plain',
  labels: pageGroupTexts.opportunities.labels,
  title: pageGroupTexts.opportunities.title,
})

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

export const activitySchema = defineActivity({
  comment: { variant: 'plain' },
  filters: [
    {
      id: 'kind',
      allLabel: pageActivityTexts.filters.kind.allLabel,
      label: pageActivityTexts.filters.kind.label,
    },
    {
      id: 'actor',
      allLabel: pageActivityTexts.filters.actor.allLabel,
      label: pageActivityTexts.filters.actor.label,
    },
  ],
  groupBy: {
    default: 'none',
    label: pageActivityTexts.groupBy.label,
    options: [
      { label: pageActivityTexts.groupBy.options.none.label, value: 'none' },
      { label: pageActivityTexts.groupBy.options.day.label, value: 'day' },
      { label: pageActivityTexts.groupBy.options.actor.label, value: 'actor' },
      { label: pageActivityTexts.groupBy.options.kind.label, value: 'kind' },
    ],
  },
  sort: {
    default: 'newest',
    label: pageActivityTexts.sort.label,
    options: [
      { label: pageActivityTexts.sort.options.newest.label, value: 'newest' },
      { label: pageActivityTexts.sort.options.oldest.label, value: 'oldest' },
    ],
  },
  version: 1,
  connectors: [
    {
      id: 'email',
      icon: 'email',
      label: pageActivityTexts.connectors.email.label,
    },
  ],
  connectorStates: [
    {
      id: 'unanswered',
      category: 'blocked',
      label: pageActivityTexts.connectorStates.unanswered.label,
    },
    {
      id: 'answered',
      category: 'done',
      label: pageActivityTexts.connectorStates.answered.label,
    },
  ],
  labels: pageActivityTexts.labels,
})

export const activityNow = new Date('2026-11-18T14:00:00.000Z')

export const activitySeenAt = '2026-11-18T10:00:00.000Z'

export const activityViewer = marina

export const activityPeople = [marina, bruno]

export const activityMentions = [
  { id: bruno.id, kind: 'person', label: bruno.label },
]

export const nextStepsSchema = defineRecordGroup({
  actions: [
    { id: 'task-open', icon: 'status', label: 'Ver tarefa' },
    { id: 'task-complete', icon: 'answered', label: 'Concluir tarefa' },
    { id: 'meeting-open', icon: 'meeting', label: 'Ver reunião' },
  ],
  display: 'list',
  iconVariant: 'plain',
  title: recordSingleLabels.attention,
})

export const nextStepsItems: readonly RecordGroupListItem[] = [
  {
    id: 'task',
    actions: ['task-open', 'task-complete'],
    icon: 'answered',
    text: 'Bruno Lima · hoje',
    title: 'Ligar para Marta sobre a proposta',
  },
  {
    id: 'meeting',
    actions: ['meeting-open'],
    icon: 'meeting',
    text: '20/11 · 10:00',
    title: 'Reunião com a diretoria',
  },
]

export const recordActions = [
  { id: 'copy-link', icon: LinkIcon, label: 'Copiar link' },
  { id: 'archive', destructive: true, label: 'Arquivar' },
]
