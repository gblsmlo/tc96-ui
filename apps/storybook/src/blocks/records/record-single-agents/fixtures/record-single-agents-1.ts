import type { RecordSingleAgents1Props } from '@tc96/blocks/records/record-single-agents/record-single-agents-1'
import notionLogo from '@thesvg/icons/notion'
import slackLogo from '@thesvg/icons/slack'
import zendeskLogo from '@thesvg/icons/zendesk'
import { avatarUrl } from '../../../../test-utils/avatar-url.ts'
import { owners } from '../../shared/record-single/record-single-data.ts'

export const supportTriage = {
  description:
    'Lê cada ticket que chega ao suporte, define o assunto e a urgência, aplica as etiquetas e escreve a primeira resposta como rascunho. Uma pessoa revisa o texto antes do envio.',
  groupOptions: {
    execution: {
      model: [
        { label: 'Claude Opus 5.6', value: 'claude-opus-5-6' },
        { label: 'Claude Sonnet 5.6', value: 'claude-sonnet-5-6' },
        { label: 'Claude Haiku 5.5', value: 'claude-haiku-5-5' },
      ],
      runtime: [
        { label: 'Nuvem São Paulo', value: 'cloud-sp' },
        { label: 'MacBook da Marina', value: 'marina-macbook' },
      ],
    },
  },
  groups: {
    apps: [
      {
        id: 'zendesk',
        logo: zendeskLogo,
        text: 'Leitura e escrita',
        title: 'Zendesk',
      },
      { id: 'slack', logo: slackLogo, text: 'Pergunta antes', title: 'Slack' },
      { id: 'notion', logo: notionLogo, text: 'Leitura', title: 'Notion' },
    ],
    execution: {
      concurrency: 4,
      model: 'claude-sonnet-5-6',
      runtime: 'cloud-sp',
    },
    mcpServers: [
      {
        id: 'tickets',
        text: 'http · 12 ferramentas',
        title: 'zendesk-tickets',
      },
      { id: 'docs', text: 'stdio · 4 ferramentas', title: 'help-center-docs' },
    ],
    skills: [
      { id: 'classify', text: 'v2.1.0', title: 'Classificar tickets' },
      { id: 'tone', text: 'v1.4.2', title: 'Tom de voz da marca' },
      { id: 'refund', text: 'v1.0.3', title: 'Política de reembolso' },
    ],
  },
  imageUrl: avatarUrl('Support Triage'),
  moreActions: [
    { icon: 'pause', id: 'pause', label: 'Pausar' },
    { icon: 'duplicate', id: 'duplicate', label: 'Duplicar' },
    { destructive: true, icon: 'delete', id: 'delete', label: 'Excluir' },
  ],
  properties: {
    createdAt: '2026-08-03T13:20:00.000Z',
    owner: 'marina',
    status: 'running',
    team: 'support',
  },
  propertyOptions: {
    owner: owners,
    team: [
      { label: 'Atendimento ao cliente', value: 'support' },
      { label: 'Operações', value: 'operations' },
      { label: 'Produto', value: 'product' },
    ],
  },
  runs: [
    {
      at: '2026-11-18T13:58:00.000Z',
      duration: '2 min até agora',
      id: 'run-1048',
      status: 'running',
      title: 'Triagem de 9 tickets novos',
      trigger: 'event',
    },
    {
      at: '2026-11-18T13:12:00.000Z',
      duration: '1 min 24 s',
      id: 'run-1047',
      result: '14 tickets etiquetados e 11 rascunhos de resposta criados.',
      status: 'done',
      title: 'Triagem de 14 tickets novos',
      trigger: 'event',
    },
    {
      at: '2026-11-18T11:00:00.000Z',
      duration: '38 s',
      id: 'run-1046',
      result:
        'O Zendesk recusou a leitura dos tickets: limite de requisições atingido.',
      status: 'failed',
      title: 'Revisão diária das etiquetas',
      trigger: 'schedule',
    },
    {
      at: '2026-11-17T19:35:00.000Z',
      duration: '52 s',
      id: 'run-1045',
      result: '3 tickets de cobrança marcados como urgentes.',
      status: 'done',
      title: 'Busca de tickets urgentes sem resposta',
      trigger: 'conversation',
    },
    {
      at: '2026-11-17T16:20:00.000Z',
      duration: '12 s',
      id: 'run-1044',
      status: 'canceled',
      title: 'Rascunho para o ticket #48213',
      trigger: 'conversation',
    },
    {
      at: '2026-11-17T11:00:00.000Z',
      duration: '2 min 6 s',
      id: 'run-1043',
      result: '62 tickets revisados e 5 etiquetas corrigidas.',
      status: 'done',
      title: 'Revisão diária das etiquetas',
      trigger: 'schedule',
    },
  ],
  starters: [
    'Quais tickets urgentes ainda estão sem resposta?',
    'Resuma os assuntos mais comuns desta semana',
    'Escreva a primeira resposta para um ticket',
    'Encontre tickets duplicados sobre cobrança',
  ],
  title: 'Support Triage',
} satisfies RecordSingleAgents1Props
