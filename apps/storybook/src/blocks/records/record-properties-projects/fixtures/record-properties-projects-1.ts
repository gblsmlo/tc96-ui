import { recordPropertiesProjects1Texts } from '@tc96/locales/pt-BR/blocks/records/record-properties-projects'
import {
  defineRecordProperties,
  type RecordPropertiesValue,
} from '@tc96/patterns'
import { avatarUrl } from '../../../../test-utils/avatar-url.ts'

export const projectSchema = defineRecordProperties({
  properties: [
    {
      id: 'status',
      icon: 'status',
      kind: 'select',
      label: recordPropertiesProjects1Texts.properties.status.label,
      options: [
        {
          appearance: { kind: 'status', value: 'backlog' },
          label:
            recordPropertiesProjects1Texts.properties.status.options.backlog
              .label,
          value: 'backlog',
        },
        {
          appearance: { kind: 'status', value: 'todo' },
          label:
            recordPropertiesProjects1Texts.properties.status.options.todo.label,
          value: 'todo',
        },
        {
          appearance: { kind: 'status', value: 'in-progress' },
          label:
            recordPropertiesProjects1Texts.properties.status.options[
              'in-progress'
            ].label,
          value: 'in-progress',
        },
        {
          appearance: { kind: 'status', value: 'in-review' },
          label:
            recordPropertiesProjects1Texts.properties.status.options[
              'in-review'
            ].label,
          value: 'in-review',
        },
        {
          appearance: { kind: 'status', value: 'done' },
          label:
            recordPropertiesProjects1Texts.properties.status.options.done.label,
          value: 'done',
        },
      ],
    },
    {
      id: 'priority',
      icon: 'priority',
      kind: 'select',
      label: recordPropertiesProjects1Texts.properties.priority.label,
      options: [
        {
          appearance: { kind: 'priority', value: 'urgent' },
          label:
            recordPropertiesProjects1Texts.properties.priority.options.urgent
              .label,
          value: 'urgent',
        },
        {
          appearance: { kind: 'priority', value: 'high' },
          label:
            recordPropertiesProjects1Texts.properties.priority.options.high
              .label,
          value: 'high',
        },
        {
          appearance: { kind: 'priority', value: 'medium' },
          label:
            recordPropertiesProjects1Texts.properties.priority.options.medium
              .label,
          value: 'medium',
        },
        {
          appearance: { kind: 'priority', value: 'low' },
          label:
            recordPropertiesProjects1Texts.properties.priority.options.low
              .label,
          value: 'low',
        },
      ],
    },
    {
      id: 'owner',
      icon: 'person',
      kind: 'person',
      label: recordPropertiesProjects1Texts.properties.owner.label,
    },
    {
      id: 'members',
      display: 'stack',
      icon: 'meeting',
      kind: 'people',
      label: recordPropertiesProjects1Texts.properties.members.label,
    },
    {
      id: 'dueDate',
      calendarDay: true,
      icon: 'due',
      kind: 'date',
      label: recordPropertiesProjects1Texts.properties.dueDate.label,
    },
    {
      id: 'tags',
      display: 'count',
      icon: 'tags',
      kind: 'tags',
      label: recordPropertiesProjects1Texts.properties.tags.label,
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

export const projectOptions = {
  members: teamMembers,
  owner: teamMembers,
  tags: [
    { label: 'Cliente', value: 'client' },
    { label: 'Interno', value: 'internal' },
    { label: 'Urgente', value: 'urgent' },
  ],
}

export const projectValue: RecordPropertiesValue<typeof projectSchema> = {
  dueDate: '2027-01-31',
  members: ['ana', 'gabriel'],
  owner: 'ana',
  priority: 'high',
  status: 'in-progress',
  tags: ['client', 'urgent'],
}
