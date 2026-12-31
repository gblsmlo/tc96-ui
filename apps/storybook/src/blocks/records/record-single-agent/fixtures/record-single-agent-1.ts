import {
  ChatCircleTextIcon,
  CopyIcon,
  CpuIcon,
  HardDrivesIcon,
  LightningIcon,
  PauseIcon,
  PlugsConnectedIcon,
  PuzzlePieceIcon,
  StackIcon,
  TrashIcon,
  UsersThreeIcon,
} from '@phosphor-icons/react'
import notionLogo from '@thesvg/icons/notion'
import slackLogo from '@thesvg/icons/slack'
import zendeskLogo from '@thesvg/icons/zendesk'
import {
  recordSingleAgent1Labels,
  recordSingleAgent1Texts,
} from '@tc96/locales/pt-BR/blocks/records/record-single-agent'
import {
  type ActivityEntry,
  defineActivity,
  defineRecordGroup,
  defineRecordProperties,
  type RecordGroupListItem,
  type RecordGroupValue,
  type RecordPropertiesValue,
} from '@tc96/patterns'
import { avatarUrl } from '../../../../test-utils/avatar-url.ts'

const activityTexts = recordSingleAgent1Texts.activity
const groupTexts = recordSingleAgent1Texts.groups
const propertyTexts = recordSingleAgent1Texts.properties.properties

const team = [
  {
    imageUrl: avatarUrl('Marina Costa'),
    label: 'Marina Costa',
    value: 'marina',
  },
  { imageUrl: avatarUrl('Bruno Lima'), label: 'Bruno Lima', value: 'bruno' },
]

export const agentImageUrl = avatarUrl('Support Triage')

export const agentTitle = 'Support Triage'

export const agentSchema = defineRecordProperties({
  properties: [
    {
      id: 'status',
      icon: 'status',
      kind: 'select',
      label: propertyTexts.status.label,
      options: [
        {
          appearance: { kind: 'status', value: 'backlog' },
          label: propertyTexts.status.options.idle.label,
          value: 'idle',
        },
        {
          appearance: { kind: 'status', value: 'in-progress' },
          label: propertyTexts.status.options.running.label,
          value: 'running',
        },
        {
          appearance: { kind: 'status', value: 'todo' },
          label: propertyTexts.status.options.paused.label,
          value: 'paused',
        },
        {
          appearance: { kind: 'status', value: 'blocked' },
          label: propertyTexts.status.options.failed.label,
          value: 'failed',
        },
      ],
      readOnly: true,
    },
    {
      id: 'owner',
      icon: 'person',
      kind: 'person',
      label: propertyTexts.owner.label,
    },
    {
      id: 'team',
      allowEmpty: true,
      icon: 'team',
      kind: 'select',
      label: propertyTexts.team.label,
      placeholder: propertyTexts.team.placeholder,
    },
    {
      id: 'createdAt',
      icon: 'date',
      kind: 'date',
      label: propertyTexts.createdAt.label,
      readOnly: true,
    },
  ],
})

export const agentOptions = {
  owner: team,
  team: [
    { label: 'Atendimento ao cliente', value: 'support' },
    { label: 'Operações', value: 'operations' },
    { label: 'Produto', value: 'product' },
  ],
}

export const agentProperties: RecordPropertiesValue<typeof agentSchema> = {
  createdAt: '2026-08-03T13:20:00.000Z',
  owner: 'marina',
  status: 'running',
  team: 'support',
}

export const startersSchema = defineRecordGroup({
  display: 'list',
  icon: 'conversation',
  iconVariant: 'plain',
  labels: groupTexts.starters.labels,
  title: groupTexts.starters.title,
})

export const startersItems: readonly RecordGroupListItem[] = [
  'Quais tickets urgentes ainda estão sem resposta?',
  'Resuma os assuntos mais comuns desta semana',
  'Escreva a primeira resposta para um ticket',
  'Encontre tickets duplicados sobre cobrança',
].map((starter) => ({ id: starter, title: starter }))

export const executionSchema = defineRecordGroup({
  display: 'fields',
  fields: [
    {
      id: 'runtime',
      icon: 'runtime',
      kind: 'select',
      label: groupTexts.execution.fields.runtime.label,
    },
    {
      id: 'model',
      icon: 'model',
      kind: 'select',
      label: groupTexts.execution.fields.model.label,
    },
    {
      id: 'concurrency',
      icon: 'concurrency',
      kind: 'number',
      label: groupTexts.execution.fields.concurrency.label,
    },
  ],
  labels: groupTexts.execution.labels,
  title: groupTexts.execution.title,
})

export const executionOptions = {
  model: [
    { label: 'Claude Opus 5.6', value: 'claude-opus-5-6' },
    { label: 'Claude Sonnet 5.6', value: 'claude-sonnet-5-6' },
    { label: 'Claude Haiku 5.5', value: 'claude-haiku-5-5' },
  ],
  runtime: [
    { label: 'Nuvem São Paulo', value: 'cloud-sp' },
    { label: 'MacBook da Marina', value: 'marina-macbook' },
  ],
}

export const executionValue: RecordGroupValue<typeof executionSchema> = {
  concurrency: 4,
  model: 'claude-sonnet-5-6',
  runtime: 'cloud-sp',
}

export const skillsSchema = defineRecordGroup({
  add: {},
  display: 'list',
  icon: 'skill',
  iconVariant: 'plain',
  labels: groupTexts.skills.labels,
  title: groupTexts.skills.title,
})

export const skillsItems: readonly RecordGroupListItem[] = [
  { id: 'classify', text: 'v2.1.0', title: 'Classificar tickets' },
  { id: 'tone', text: 'v1.4.2', title: 'Tom de voz da marca' },
  { id: 'refund', text: 'v1.0.3', title: 'Política de reembolso' },
]

export const mcpServersSchema = defineRecordGroup({
  add: {},
  display: 'list',
  icon: 'mcpServer',
  iconVariant: 'plain',
  labels: groupTexts.mcpServers.labels,
  title: groupTexts.mcpServers.title,
})

export const mcpServersItems: readonly RecordGroupListItem[] = [
  { id: 'tickets', text: 'http · 12 ferramentas', title: 'zendesk-tickets' },
  { id: 'docs', text: 'stdio · 4 ferramentas', title: 'help-center-docs' },
]

const logoUrl = (svg: string) =>
  `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`

export const agentApps = [
  {
    id: 'zendesk',
    logoUrl: logoUrl(zendeskLogo.svg),
    text: 'Leitura e escrita',
    title: 'Zendesk',
  },
  {
    id: 'slack',
    logoUrl: logoUrl(slackLogo.svg),
    text: 'Pergunta antes',
    title: 'Slack',
  },
  {
    id: 'notion',
    logoUrl: logoUrl(notionLogo.svg),
    text: 'Leitura',
    title: 'Notion',
  },
]

export const moreActions = [
  { id: 'pause', icon: PauseIcon, label: 'Pausar' },
  { id: 'duplicate', icon: CopyIcon, label: 'Duplicar' },
  { id: 'delete', destructive: true, icon: TrashIcon, label: 'Excluir' },
]

export const agentDescription =
  'Lê cada ticket que chega ao suporte, define o assunto e a urgência, aplica as etiquetas e escreve a primeira resposta como rascunho. Uma pessoa revisa o texto antes do envio.'

export const activitySchema = defineActivity({
  connectors: [
    {
      id: 'conversation',
      icon: 'conversation',
      label: activityTexts.connectors.conversation.label,
    },
    { id: 'event', icon: 'event', label: activityTexts.connectors.event.label },
    {
      id: 'schedule',
      icon: 'schedule',
      label: activityTexts.connectors.schedule.label,
    },
  ],
  connectorStates: [
    {
      id: 'running',
      category: 'running',
      label: activityTexts.connectorStates.running.label,
    },
    {
      id: 'done',
      category: 'done',
      label: activityTexts.connectorStates.done.label,
    },
    {
      id: 'failed',
      category: 'failed',
      label: activityTexts.connectorStates.failed.label,
    },
    {
      id: 'canceled',
      category: 'canceled',
      label: activityTexts.connectorStates.canceled.label,
    },
  ],
  labels: activityTexts.labels,
  version: 1,
})

export const activityNow = new Date('2026-11-18T14:00:00.000Z')

export const agentIcons = {
  team: UsersThreeIcon,
  conversation: ChatCircleTextIcon,
  runtime: HardDrivesIcon,
  model: CpuIcon,
  concurrency: StackIcon,
  skill: PuzzlePieceIcon,
  mcpServer: PlugsConnectedIcon,
  event: LightningIcon,
}

export const agentRuns: readonly ActivityEntry[] = [
  {
    at: '2026-11-18T13:58:00.000Z',
    detail: '2 min até agora',
    id: 'run-1048',
    state: 'running',
    object: 'Triagem de 9 tickets novos',
    connector: 'event',
    kind: 'connector',
    verb: recordSingleAgent1Labels.runStarted,
  },
  {
    at: '2026-11-18T13:12:00.000Z',
    detail: '1 min 24 s',
    id: 'run-1047',
    body: '14 tickets etiquetados e 11 rascunhos de resposta criados.',
    state: 'done',
    object: 'Triagem de 14 tickets novos',
    connector: 'event',
    kind: 'connector',
    verb: recordSingleAgent1Labels.runStarted,
  },
  {
    at: '2026-11-18T11:00:00.000Z',
    detail: '38 s',
    id: 'run-1046',
    body: 'O Zendesk recusou a leitura dos tickets: limite de requisições atingido.',
    state: 'failed',
    object: 'Revisão diária das etiquetas',
    connector: 'schedule',
    kind: 'connector',
    verb: recordSingleAgent1Labels.runStarted,
  },
  {
    at: '2026-11-17T19:35:00.000Z',
    detail: '52 s',
    id: 'run-1045',
    body: '3 tickets de cobrança marcados como urgentes.',
    state: 'done',
    object: 'Busca de tickets urgentes sem resposta',
    connector: 'conversation',
    kind: 'connector',
    verb: recordSingleAgent1Labels.runStarted,
  },
  {
    at: '2026-11-17T16:20:00.000Z',
    detail: '12 s',
    id: 'run-1044',
    state: 'canceled',
    object: 'Rascunho para o ticket #48213',
    connector: 'conversation',
    kind: 'connector',
    verb: recordSingleAgent1Labels.runStarted,
  },
  {
    at: '2026-11-17T11:00:00.000Z',
    detail: '2 min 6 s',
    id: 'run-1043',
    body: '62 tickets revisados e 5 etiquetas corrigidas.',
    state: 'done',
    object: 'Revisão diária das etiquetas',
    connector: 'schedule',
    kind: 'connector',
    verb: recordSingleAgent1Labels.runStarted,
  },
]
