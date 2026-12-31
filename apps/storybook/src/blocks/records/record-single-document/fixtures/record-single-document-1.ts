import { PushPinIcon, TrashIcon } from '@phosphor-icons/react'
import { recordSingleDocument1Texts } from '@tc96/locales/pt-BR/blocks/records/record-single-document'
import {
  type ActivityEntry,
  type ActivityPersonActor,
  defineActivity,
  defineRecordProperties,
  type RecordPropertiesValue,
} from '@tc96/patterns'
import { avatarUrl } from '../../../../test-utils/avatar-url.ts'

const activityTexts = recordSingleDocument1Texts.activity
const propertyTexts = recordSingleDocument1Texts.properties.properties

const team = [
  {
    imageUrl: avatarUrl('Marina Costa'),
    label: 'Marina Costa',
    value: 'marina',
  },
  { imageUrl: avatarUrl('Bruno Lima'), label: 'Bruno Lima', value: 'bruno' },
]

const marina: ActivityPersonActor = {
  id: 'marina',
  imageUrl: avatarUrl('Marina Costa'),
  kind: 'person',
  label: 'Marina Costa',
}

const bruno: ActivityPersonActor = {
  id: 'bruno',
  imageUrl: avatarUrl('Bruno Lima'),
  kind: 'person',
  label: 'Bruno Lima',
}

export const noteTitle = 'Perguntas para a reunião com Helena'

export const noteSchema = defineRecordProperties({
  properties: [
    {
      id: 'owner',
      icon: 'person',
      kind: 'person',
      label: propertyTexts.owner.label,
    },
    {
      id: 'tags',
      display: 'count',
      icon: 'tags',
      kind: 'tags',
      label: propertyTexts.tags.label,
    },
    {
      id: 'createdAt',
      icon: 'schedule',
      kind: 'date',
      label: propertyTexts.createdAt.label,
      readOnly: true,
    },
    {
      id: 'updatedAt',
      icon: 'schedule',
      kind: 'date',
      label: propertyTexts.updatedAt.label,
      readOnly: true,
    },
    {
      id: 'visibility',
      icon: 'visibility',
      kind: 'select',
      label: propertyTexts.visibility.label,
      options: [
        {
          icon: 'private',
          label: propertyTexts.visibility.options.private.label,
          value: 'private',
        },
        {
          icon: 'meeting',
          label: propertyTexts.visibility.options.shared.label,
          value: 'shared',
        },
        {
          icon: 'public',
          label: propertyTexts.visibility.options.workspace.label,
          value: 'workspace',
        },
      ],
    },
    {
      id: 'pinned',
      icon: 'pin',
      kind: 'toggle',
      label: propertyTexts.pinned.label,
    },
  ],
})

export const noteOptions = {
  owner: team,
  tags: [
    { label: 'Consumidor', value: 'Consumidor' },
    { label: 'Banco', value: 'Banco' },
  ],
}

export const noteProperties: RecordPropertiesValue<typeof noteSchema> = {
  createdAt: '2026-11-17T20:00:00.000Z',
  owner: 'marina',
  pinned: true,
  tags: ['Consumidor'],
  updatedAt: '2026-11-18T11:40:00.000Z',
  visibility: 'shared',
}

export const moreActions = [
  { id: 'delete', destructive: true, icon: TrashIcon, label: 'Excluir nota' },
]

export const activityEntries: readonly ActivityEntry[] = [
  {
    id: 'question',
    actor: bruno,
    at: '2026-11-18T11:40:00.000Z',
    body: 'Incluí a pergunta sobre o cancelamento.',
    kind: 'comment',
  },
  {
    id: 'created',
    actor: marina,
    at: '2026-11-17T20:00:00.000Z',
    kind: 'action',
    verb: 'criou a nota',
  },
]

export const noteText = [
  {
    children: [
      {
        text: 'O banco diz que Helena aceitou o seguro por telefone. Ela lembra da ligação, mas não de ter aceitado.',
      },
    ],
    type: 'p',
  },
  { children: [{ text: 'O que perguntar na reunião' }], type: 'h2' },
  {
    children: [
      {
        children: [
          {
            children: [{ text: 'Quando foi a ligação e quem ligou' }],
            type: 'lic',
          },
        ],
        type: 'li',
      },
      {
        children: [
          {
            children: [
              { text: 'Se ela pediu o cancelamento, e por qual canal' },
            ],
            type: 'lic',
          },
        ],
        type: 'li',
      },
      {
        children: [
          {
            children: [{ text: 'Se a cobrança aparece na fatura de outubro' }],
            type: 'lic',
          },
        ],
        type: 'li',
      },
    ],
    type: 'ul',
  },
  { children: [{ text: 'O que pedir ao banco' }], type: 'h2' },
  {
    children: [
      {
        text: 'A gravação da ligação. Sem ela, o contrato não prova que Helena aceitou.',
      },
    ],
    type: 'p',
  },
]

export const activitySchema = defineActivity({
  comment: { variant: 'plain' },
  filters: [
    {
      id: 'kind',
      allLabel: activityTexts.filters.kind.allLabel,
      label: activityTexts.filters.kind.label,
    },
    {
      id: 'actor',
      allLabel: activityTexts.filters.actor.allLabel,
      label: activityTexts.filters.actor.label,
    },
  ],
  groupBy: {
    default: 'none',
    label: activityTexts.groupBy.label,
    options: [
      { label: activityTexts.groupBy.options.none.label, value: 'none' },
      { label: activityTexts.groupBy.options.day.label, value: 'day' },
      { label: activityTexts.groupBy.options.actor.label, value: 'actor' },
      { label: activityTexts.groupBy.options.kind.label, value: 'kind' },
    ],
  },
  sort: {
    default: 'newest',
    label: activityTexts.sort.label,
    options: [
      { label: activityTexts.sort.options.newest.label, value: 'newest' },
      { label: activityTexts.sort.options.oldest.label, value: 'oldest' },
    ],
  },
  version: 1,
  connectors: [
    { id: 'email', icon: 'email', label: activityTexts.connectors.email.label },
  ],
  connectorStates: [
    {
      id: 'unanswered',
      category: 'blocked',
      label: activityTexts.connectorStates.unanswered.label,
    },
    {
      id: 'answered',
      category: 'done',
      label: activityTexts.connectorStates.answered.label,
    },
  ],
  labels: activityTexts.labels,
})

export const activityNow = new Date('2026-11-18T14:00:00.000Z')

export const activitySeenAt = '2026-11-18T10:00:00.000Z'

export const activityViewer = marina

export const activityPeople = [marina, bruno]

export const activityMentions = [
  { id: bruno.id, kind: 'person', label: bruno.label },
]

export const noteIcons = { pin: PushPinIcon }
