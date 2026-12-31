import { recordGroupProperties1Texts } from '@tc96/locales/pt-BR/blocks/records/record-group-properties'
import { defineRecordGroup, type RecordGroupValue } from '@tc96/patterns'
import { avatarUrl } from '../../../../test-utils/avatar-url.ts'

export const propertiesSchema = defineRecordGroup({
  display: 'fields',
  fields: [
    {
      id: 'status',
      kind: 'select',
      label: recordGroupProperties1Texts.fields.status.label,
      placeholder: recordGroupProperties1Texts.fields.status.placeholder,
      options: [
        {
          appearance: { kind: 'status', value: 'todo' },
          label: recordGroupProperties1Texts.fields.status.options.todo.label,
          value: 'todo',
        },
        {
          appearance: { kind: 'status', value: 'in-progress' },
          label:
            recordGroupProperties1Texts.fields.status.options['in-progress']
              .label,
          value: 'in-progress',
        },
        {
          appearance: { kind: 'status', value: 'done' },
          label: recordGroupProperties1Texts.fields.status.options.done.label,
          value: 'done',
        },
        {
          appearance: { kind: 'status', value: 'canceled' },
          label:
            recordGroupProperties1Texts.fields.status.options.canceled.label,
          value: 'canceled',
        },
      ],
    },
    {
      id: 'priority',
      kind: 'select',
      label: recordGroupProperties1Texts.fields.priority.label,
      placeholder: recordGroupProperties1Texts.fields.priority.placeholder,
      options: [
        {
          appearance: { kind: 'priority', value: 'urgent' },
          label:
            recordGroupProperties1Texts.fields.priority.options.urgent.label,
          value: 'urgent',
        },
        {
          appearance: { kind: 'priority', value: 'high' },
          label: recordGroupProperties1Texts.fields.priority.options.high.label,
          value: 'high',
        },
        {
          appearance: { kind: 'priority', value: 'medium' },
          label:
            recordGroupProperties1Texts.fields.priority.options.medium.label,
          value: 'medium',
        },
        {
          appearance: { kind: 'priority', value: 'low' },
          label: recordGroupProperties1Texts.fields.priority.options.low.label,
          value: 'low',
        },
      ],
    },
    {
      id: 'type',
      kind: 'select',
      label: recordGroupProperties1Texts.fields.type.label,
      placeholder: recordGroupProperties1Texts.fields.type.placeholder,
      options: [
        {
          label: recordGroupProperties1Texts.fields.type.options.internal.label,
          value: 'internal',
        },
        {
          label: recordGroupProperties1Texts.fields.type.options.meeting.label,
          value: 'meeting',
        },
        {
          label: recordGroupProperties1Texts.fields.type.options.call.label,
          value: 'call',
        },
      ],
    },
    {
      id: 'tags',
      countLabel: recordGroupProperties1Texts.fields.tags.countLabel,
      display: 'count',
      kind: 'tags',
      label: recordGroupProperties1Texts.fields.tags.label,
      placeholder: recordGroupProperties1Texts.fields.tags.placeholder,
      options: [
        {
          label: recordGroupProperties1Texts.fields.tags.options.campaign.label,
          value: 'campaign',
        },
        {
          label: recordGroupProperties1Texts.fields.tags.options.proposal.label,
          value: 'proposal',
        },
        {
          label: recordGroupProperties1Texts.fields.tags.options.urgent.label,
          value: 'urgent',
        },
      ],
    },
    {
      id: 'owner',
      kind: 'person',
      label: recordGroupProperties1Texts.fields.owner.label,
      placeholder: recordGroupProperties1Texts.fields.owner.placeholder,
    },
    {
      id: 'visibility',
      allowEmpty: false,
      display: 'summary',
      kind: 'tags',
      label: recordGroupProperties1Texts.fields.visibility.label,
      placeholder: recordGroupProperties1Texts.fields.visibility.placeholder,
      options: [
        {
          exclusive: true,
          icon: 'public',
          label:
            recordGroupProperties1Texts.fields.visibility.options.public.label,
          value: 'public',
        },
        {
          exclusive: true,
          icon: 'private',
          label:
            recordGroupProperties1Texts.fields.visibility.options.private.label,
          value: 'private',
        },
        {
          icon: 'person',
          label:
            recordGroupProperties1Texts.fields.visibility.options.owner.label,
          value: 'owner',
        },
        {
          icon: 'meeting',
          label:
            recordGroupProperties1Texts.fields.visibility.options.team.label,
          value: 'team',
        },
        {
          icon: 'visibility',
          label:
            recordGroupProperties1Texts.fields.visibility.options.followers
              .label,
          value: 'followers',
        },
      ],
      valueIcon: 'visibility',
    },
  ],
  labels: recordGroupProperties1Texts.labels,
  title: recordGroupProperties1Texts.title,
})

export const teamMembers = [
  {
    imageUrl: avatarUrl('Gabriel Melo'),
    label: 'Gabriel Melo',
    value: 'gabriel',
  },
  { imageUrl: avatarUrl('Ana Souza'), label: 'Ana Souza', value: 'ana' },
]

export const propertiesValue: RecordGroupValue<typeof propertiesSchema> = {
  owner: 'gabriel',
  priority: 'high',
  status: 'canceled',
  tags: ['campaign', 'proposal'],
  type: 'internal',
  visibility: ['owner', 'team'],
}
