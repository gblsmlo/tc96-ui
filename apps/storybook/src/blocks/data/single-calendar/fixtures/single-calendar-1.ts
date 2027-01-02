import { FileTextIcon, XCircleIcon } from '@phosphor-icons/react'
import { recordSingleCalendar1Texts } from '@tc96/locales/pt-BR/blocks/records/record-single-calendar'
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

const activityTexts = recordSingleCalendar1Texts.activity
const groupTexts = recordSingleCalendar1Texts.groups
const propertyTexts = recordSingleCalendar1Texts.properties.properties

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

export const appointmentTitle = 'Reunião com Helena sobre a contestação'

export const appointmentSchema = defineRecordProperties({
  properties: [
    {
      id: 'schedule',
      icon: 'schedule',
      kind: 'schedule',
      label: propertyTexts.schedule.label,
    },
    {
      id: 'modality',
      icon: 'meeting',
      kind: 'select',
      label: propertyTexts.modality.label,
      options: [
        {
          icon: 'location',
          label: propertyTexts.modality.options['in-person'].label,
          value: 'in-person',
        },
        {
          icon: 'video',
          label: propertyTexts.modality.options.video.label,
          value: 'video',
        },
        {
          icon: 'phone',
          label: propertyTexts.modality.options.phone.label,
          value: 'phone',
        },
      ],
      allowEmpty: true,
      placeholder: propertyTexts.modality.placeholder,
    },
    {
      id: 'location',
      copyable: true,
      icon: 'location',
      kind: 'text',
      label: propertyTexts.location.label,
      placeholder: propertyTexts.location.placeholder,
    },
    {
      id: 'meetingUrl',
      copyable: true,
      icon: 'link',
      kind: 'text',
      label: propertyTexts.meetingUrl.label,
      link: true,
      placeholder: propertyTexts.meetingUrl.placeholder,
    },
    {
      id: 'phone',
      copyable: true,
      icon: 'phone',
      kind: 'phone',
      label: propertyTexts.phone.label,
      placeholder: propertyTexts.phone.placeholder,
    },
    {
      id: 'attendees',
      display: 'stack',
      icon: 'meeting',
      kind: 'people',
      label: propertyTexts.attendees.label,
      placeholder: propertyTexts.attendees.placeholder,
    },
    {
      id: 'owner',
      icon: 'person',
      kind: 'person',
      label: propertyTexts.owner.label,
    },
    {
      id: 'calendar',
      icon: 'date',
      kind: 'select',
      label: propertyTexts.calendar.label,
      options: [
        {
          label: propertyTexts.calendar.options.personal.label,
          value: 'personal',
        },
        { label: propertyTexts.calendar.options.sales.label, value: 'sales' },
        {
          label: propertyTexts.calendar.options.appointments.label,
          value: 'appointments',
        },
      ],
    },
    {
      id: 'availability',
      icon: 'status',
      kind: 'select',
      label: propertyTexts.availability.label,
      options: [
        { label: propertyTexts.availability.options.busy.label, value: 'busy' },
        { label: propertyTexts.availability.options.free.label, value: 'free' },
      ],
    },
    {
      id: 'tags',
      display: 'count',
      icon: 'tags',
      kind: 'tags',
      label: propertyTexts.tags.label,
      placeholder: propertyTexts.tags.placeholder,
    },
  ],
})

export const appointmentOptions = {
  attendees: team,
  owner: team,
  tags: [
    { label: 'Consumidor', value: 'Consumidor' },
    { label: 'Banco', value: 'Banco' },
  ],
}

export const appointmentProperties: RecordPropertiesValue<
  typeof appointmentSchema
> = {
  attendees: ['marina', 'bruno'],
  availability: 'busy',
  calendar: 'appointments',
  location: null,
  meetingUrl: 'https://meet.example.com/helena',
  modality: 'video',
  owner: 'marina',
  phone: '+551155550142',
  schedule: {
    allDay: false,
    endTime: '15:00',
    frequency: null,
    from: new Date(2026, 10, 20),
    reminders: ['30'],
    startTime: '14:00',
    until: null,
  },
  tags: ['Consumidor'],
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
    id: 'defense',
    text: '26/10/2026',
    title: 'Contestação do banco.pdf',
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
    {
      id: 'createdBy',
      kind: 'person',
      label: groupTexts.record.fields.createdBy.label,
      readOnly: true,
    },
  ],
  labels: groupTexts.record.labels,
  title: groupTexts.record.title,
})

export const recordOptions = { createdBy: team }

export const recordValue: RecordGroupValue<typeof recordSchema> = {
  createdAt: '2026-11-16T17:00:00.000Z',
  createdBy: 'marina',
  updatedAt: '2026-11-17T18:00:00.000Z',
}

export const moreActions = [
  {
    id: 'cancel',
    destructive: true,
    icon: XCircleIcon,
    label: 'Cancelar compromisso',
  },
]

export const activityEntries: readonly ActivityEntry[] = [
  {
    id: 'confirmed',
    actor: bruno,
    at: '2026-11-18T12:30:00.000Z',
    body: 'Helena confirmou e vai entrar pelo celular.',
    kind: 'comment',
  },
  {
    id: 'moved',
    actor: marina,
    at: '2026-11-17T18:00:00.000Z',
    kind: 'action',
    object: '20 de nov. às 14:00',
    preposition: 'para',
    subject: 'Data',
    verb: 'alterou',
  },
  {
    id: 'created',
    actor: marina,
    at: '2026-11-16T17:00:00.000Z',
    kind: 'action',
    verb: 'criou o compromisso',
  },
]

export const appointmentDescription =
  'Explicar à cliente o que o banco respondeu e combinar quais extratos faltam.\nPedir que ela separe a fatura de outubro.'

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

export const appointmentIcons = { document: FileTextIcon }
