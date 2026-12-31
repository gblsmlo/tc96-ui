import { FileTextIcon } from '@phosphor-icons/react'
import { recordSingleTask1Texts } from '@tc96/locales/pt-BR/blocks/records/record-single-task'
import {
  type ActivityEntry,
  type ActivityPersonActor,
  defineActivity,
  defineRecordGroup,
  defineRecordProperties,
  type RecordGroupListItem,
  type RecordGroupValue,
  type RecordPropertiesValue,
} from '@tc96/patterns'
import { avatarUrl } from '../../../../test-utils/avatar-url.ts'

const activityTexts = recordSingleTask1Texts.activity
const groupTexts = recordSingleTask1Texts.groups
const propertyTexts = recordSingleTask1Texts.properties.properties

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

export const taskTitle = 'Pedir extrato atualizado à cliente'

export const taskSchema = defineRecordProperties({
  properties: [
    {
      id: 'status',
      icon: 'status',
      kind: 'select',
      label: propertyTexts.status.label,
      options: [
        {
          appearance: { kind: 'status', value: 'todo' },
          label: propertyTexts.status.options.todo.label,
          value: 'todo',
        },
        {
          appearance: { kind: 'status', value: 'in-progress' },
          label: propertyTexts.status.options['in-progress'].label,
          value: 'in-progress',
        },
        {
          appearance: { kind: 'status', value: 'in-review' },
          label: propertyTexts.status.options['in-review'].label,
          value: 'in-review',
        },
        {
          appearance: { kind: 'status', value: 'done' },
          label: propertyTexts.status.options.done.label,
          value: 'done',
        },
        {
          appearance: { kind: 'status', value: 'canceled' },
          label: propertyTexts.status.options.canceled.label,
          value: 'canceled',
        },
      ],
    },
    {
      id: 'priority',
      icon: 'priority',
      kind: 'select',
      label: propertyTexts.priority.label,
      options: [
        {
          appearance: { kind: 'priority', value: 'urgent' },
          label: propertyTexts.priority.options.urgent.label,
          value: 'urgent',
        },
        {
          appearance: { kind: 'priority', value: 'high' },
          label: propertyTexts.priority.options.high.label,
          value: 'high',
        },
        {
          appearance: { kind: 'priority', value: 'medium' },
          label: propertyTexts.priority.options.medium.label,
          value: 'medium',
        },
        {
          appearance: { kind: 'priority', value: 'low' },
          label: propertyTexts.priority.options.low.label,
          value: 'low',
        },
      ],
    },
    {
      id: 'owner',
      icon: 'person',
      kind: 'person',
      label: propertyTexts.owner.label,
    },
    {
      id: 'dueDate',
      calendarDay: true,
      icon: 'due',
      kind: 'date',
      label: propertyTexts.dueDate.label,
    },
  ],
})

export const taskOptions = { owner: team }

export const taskProperties: RecordPropertiesValue<typeof taskSchema> = {
  dueDate: '2026-11-19',
  owner: 'bruno',
  priority: 'high',
  status: 'todo',
}

export const documentsSchema = defineRecordGroup({
  add: {},
  display: 'list',
  icon: 'document',
  iconVariant: 'plain',
  labels: groupTexts.documents.labels,
  title: groupTexts.documents.title,
})

export const documentsItems: readonly RecordGroupListItem[] = [
  {
    id: 'statements',
    text: '08/09/2026',
    title: 'Extratos até agosto.pdf',
    tone: 'info',
  },
]

export const recordSchema = defineRecordGroup({
  display: 'fields',
  fields: [
    {
      id: 'createdAt',
      kind: 'dateTime',
      label: groupTexts.record.fields.createdAt.label,
      readOnly: true,
    },
    {
      id: 'updatedAt',
      kind: 'dateTime',
      label: groupTexts.record.fields.updatedAt.label,
      readOnly: true,
    },
  ],
  labels: groupTexts.record.labels,
  title: groupTexts.record.title,
})

export const recordValue: RecordGroupValue<typeof recordSchema> = {
  createdAt: '2026-11-16T16:45:00.000Z',
  updatedAt: '2026-11-18T13:20:00.000Z',
}

export const activityEntries: readonly ActivityEntry[] = [
  {
    id: 'september-checked',
    actor: bruno,
    at: '2026-11-18T13:20:00.000Z',
    body: 'Setembro chegou completo. Falta outubro e o começo de novembro.',
    kind: 'comment',
  },
  {
    id: 'september-received',
    at: '2026-11-18T12:55:00.000Z',
    body: 'Bom dia! Segue o extrato de setembro. O de outubro eu consigo baixar hoje à noite.',
    connector: 'email',
    kind: 'connector',
    object: 'Extrato de setembro, de Helena Siqueira',
    state: 'unanswered',
    verb: 'recebeu',
  },
  {
    id: 'invoice',
    actor: marina,
    at: '2026-11-18T12:40:00.000Z',
    body: 'Peça também a fatura de outubro.',
    kind: 'comment',
    replies: [
      {
        id: 'invoice-reply',
        actor: bruno,
        at: '2026-11-18T12:48:00.000Z',
        body: 'Pedi junto com os extratos.',
        kind: 'comment',
        verb: 'respondeu',
      },
    ],
  },
  {
    id: 'message-done',
    actor: bruno,
    at: '2026-11-17T20:10:00.000Z',
    kind: 'action',
    object: 'Mandar mensagem à cliente',
    verb: 'concluiu',
  },
  {
    id: 'request-sent',
    at: '2026-11-17T20:05:00.000Z',
    body: 'Olá, Helena. Para mostrar que a cobrança continua, precisamos dos extratos de setembro a novembro. Pode responder a este e-mail com os arquivos.',
    connector: 'email',
    kind: 'connector',
    object: 'Pedido de extratos, para Helena Siqueira',
    state: 'answered',
    verb: 'enviou',
  },
]

export const taskDescription =
  'Precisamos dos extratos de setembro a novembro para mostrar que a cobrança continua.'

export const subtasks = [
  { id: 'message', completed: true, title: 'Mandar mensagem à cliente' },
  { id: 'september', completed: true, title: 'Receber o extrato de setembro' },
  { id: 'october', completed: false, title: 'Receber o extrato de outubro' },
  { id: 'november', completed: false, title: 'Receber o extrato de novembro' },
  { id: 'months', completed: false, title: 'Conferir os meses recebidos' },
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

export const taskIcons = { document: FileTextIcon }
