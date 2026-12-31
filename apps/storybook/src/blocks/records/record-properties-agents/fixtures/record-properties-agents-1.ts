import { recordSingleAgent1Texts } from '@tc96/locales/pt-BR/blocks/records/record-single-agent'
import {
  defineRecordProperties,
  type RecordPropertiesValue,
} from '@tc96/patterns'
import { propertyIcons } from '@tc96/primitives/lib/vocabulary'
import { avatarUrl } from '../../../../test-utils/avatar-url.ts'

const agentTexts = recordSingleAgent1Texts.properties

export const agentSchema = defineRecordProperties({
  properties: [
    {
      id: 'status',
      icon: 'status',
      kind: 'select',
      label: agentTexts.properties.status.label,
      options: [
        {
          appearance: { kind: 'status', value: 'backlog' },
          label: agentTexts.properties.status.options.idle.label,
          value: 'idle',
        },
        {
          appearance: { kind: 'status', value: 'in-progress' },
          label: agentTexts.properties.status.options.running.label,
          value: 'running',
        },
        {
          appearance: { kind: 'status', value: 'todo' },
          label: agentTexts.properties.status.options.paused.label,
          value: 'paused',
        },
        {
          appearance: { kind: 'status', value: 'blocked' },
          label: agentTexts.properties.status.options.failed.label,
          value: 'failed',
        },
      ],
      readOnly: true,
    },
    {
      id: 'owner',
      icon: 'person',
      kind: 'person',
      label: agentTexts.properties.owner.label,
    },
    {
      id: 'team',
      allowEmpty: true,
      icon: 'team',
      kind: 'select',
      label: agentTexts.properties.team.label,
      placeholder: agentTexts.properties.team.placeholder,
    },
    {
      id: 'createdAt',
      icon: 'date',
      kind: 'date',
      label: agentTexts.properties.createdAt.label,
      readOnly: true,
    },
  ],
})

export const agentIcons = { team: propertyIcons.meeting }

const teamMembers = [
  {
    imageUrl: avatarUrl('Marina Costa'),
    label: 'Marina Costa',
    value: 'marina',
  },
  { imageUrl: avatarUrl('Bruno Lima'), label: 'Bruno Lima', value: 'bruno' },
]

export const agentOptions = {
  owner: teamMembers,
  team: [
    { label: 'Atendimento ao cliente', value: 'support' },
    { label: 'Operações', value: 'operations' },
    { label: 'Produto', value: 'product' },
  ],
}

export const agentValue: RecordPropertiesValue<typeof agentSchema> = {
  createdAt: '2026-08-03T13:20:00.000Z',
  owner: 'marina',
  status: 'running',
  team: 'support',
}
