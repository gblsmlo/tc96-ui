import { recordSingleContact1Texts } from '@tc96/locales/pt-BR/blocks/records/record-single-contact'
import {
  type ActivityEntry,
  type ActivityPersonActor,
  defineActivity,
} from '@tc96/patterns'
import { avatarUrl } from '../../../../test-utils/avatar-url.ts'

const activityTexts = recordSingleContact1Texts.activity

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

export const activityNow = new Date('2026-12-05T18:00:00.000Z')

export const activityViewer: ActivityPersonActor = {
  id: 'gabriel',
  imageUrl: avatarUrl('Gabriel Melo'),
  kind: 'person',
  label: 'Gabriel Melo',
}

const ana: ActivityPersonActor = {
  id: 'ana',
  imageUrl: avatarUrl('Ana Souza'),
  kind: 'person',
  label: 'Ana Souza',
}

export const activityPeople = [activityViewer, ana]

export const activityMentions = [
  { id: ana.id, kind: 'person', label: ana.label },
]

export const activityEntries: readonly ActivityEntry[] = [
  {
    id: 'canceled',
    actor: activityViewer,
    at: '2026-12-05T15:23:00.000Z',
    kind: 'action',
    object: 'Cancelado',
    preposition: 'para',
    subject: 'Status',
    verb: 'alterou',
  },
  {
    id: 'settled',
    actor: activityViewer,
    at: '2026-12-05T15:20:00.000Z',
    body: 'As partes fecharam acordo. Não vamos mais recorrer.',
    kind: 'comment',
  },
  {
    id: 'agreement',
    at: '2026-12-04T13:10:00.000Z',
    body: 'Segue o acordo assinado pelas duas partes.',
    connector: 'email',
    kind: 'connector',
    object: 'Acordo assinado, de Rafael Nunes',
    state: 'answered',
    verb: 'recebeu',
  },
  {
    id: 'scope',
    actor: ana,
    at: '2026-11-27T14:00:00.000Z',
    body: 'A sentença negou só as horas extras. O recurso trata apenas delas?',
    kind: 'comment',
    replies: [
      {
        id: 'scope-reply',
        actor: activityViewer,
        at: '2026-11-27T14:25:00.000Z',
        body: 'Sim, o restante fica como está.',
        kind: 'comment',
        verb: 'respondeu',
      },
    ],
  },
  {
    id: 'created',
    actor: activityViewer,
    at: '2026-11-23T01:34:00.000Z',
    kind: 'action',
    verb: 'criou a tarefa',
  },
]
