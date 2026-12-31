import {
  ChatTextIcon,
  ClockCounterClockwiseIcon,
  UserIcon,
  UsersThreeIcon,
} from '@phosphor-icons/react'
import { customerConversation1Texts } from '@tc96/locales/pt-BR/blocks/application/customer-conversation'
import { vocabulary } from '@tc96/locales/pt-BR/vocabulary'
import {
  type ChatsPanelItemProps,
  defineRecordGroup,
  defineRecordPreview,
} from '@tc96/patterns'
import gmail from '@thesvg/icons/gmail'
import instagram from '@thesvg/icons/instagram'
import messenger from '@thesvg/icons/messenger'
import whatsapp from '@thesvg/icons/whatsapp'
import { avatarUrl } from '../../../../test-utils/avatar-url.ts'

export type InboxView = 'all' | 'mine' | 'unassigned'

export type InboxMode = 'note' | 'reply'

export interface InboxContact {
  company: string | null
  email: string | null
  imageUrl?: string
  location: string | null
  name: string
  phone: string | null
}

interface MessageBase {
  at: string
  id: string
  text: string
}

export type InboxMessage =
  | (MessageBase & { kind: 'customer' })
  | (MessageBase & { kind: 'event' })
  | (MessageBase & { author: string; kind: 'note' })
  | (MessageBase & {
      author: string
      delivery: 'delivered' | 'failed' | 'read' | 'sent'
      kind: 'reply'
    })

export interface InboxConversation {
  channel: string
  closed: boolean
  contactId: string
  createdAt: string
  id: string
  inbox: string
  messages: readonly InboxMessage[]
  owner: string | null
  priority: 'high' | 'low' | 'medium' | 'urgent' | null
  tags: readonly string[]
  team: string | null
  unreadCount: number
}

export const inboxNow = new Date('2026-11-18T14:00:00.000Z')

export const inboxDates = { locale: 'pt-BR', timeZone: 'America/Sao_Paulo' }

export const inboxViewer = { label: 'Marina Costa', value: 'marina' }

export const inboxAgents = [
  { fallback: 'MC', ...inboxViewer },
  { fallback: 'BL', label: 'Bruno Lima', value: 'bruno' },
  { fallback: 'JP', label: 'Júlia Prado', value: 'julia' },
]

export const inboxTeams = [
  { label: 'Atendimento', value: 'support' },
  { label: 'Financeiro', value: 'billing' },
  { label: 'Trocas e entregas', value: 'delivery' },
]

export const inboxTags = [
  { label: 'entrega', value: 'entrega' },
  { label: 'troca', value: 'troca' },
  { label: 'cobrança', value: 'cobrança' },
  { label: 'dúvida', value: 'dúvida' },
  { label: 'cliente vip', value: 'cliente vip' },
]

export const inboxChannels: Readonly<
  Record<string, { label: string; mark?: ChatsPanelItemProps['channel'] }>
> = {
  whatsapp: { label: 'WhatsApp', mark: whatsapp },
  instagram: { label: 'Instagram', mark: instagram },
  messenger: { label: 'Messenger', mark: messenger },
  email: { label: vocabulary.property.email, mark: gmail },
  website: { label: 'Site' },
}

export const inboxFilters = [
  {
    allLabel: 'Abertas e encerradas',
    id: 'state',
    label: vocabulary.property.status,
    options: [
      { label: vocabulary.state.open, value: 'open' },
      { label: vocabulary.state.closed, value: 'closed' },
    ],
  },
  {
    allLabel: 'Todos os canais',
    id: 'channel',
    label: 'Canal',
    options: Object.entries(inboxChannels).map(([value, { label }]) => ({
      label,
      value,
    })),
  },
]

export const inboxSorts = [
  { label: 'Mais recentes', value: 'newest' },
  { label: 'Mais antigas', value: 'oldest' },
]

export const inboxActions = [
  { id: 'assign', label: 'Atribuir a mim' },
  { id: 'unread', label: 'Marcar como não lida' },
]

const labelOf = (
  options: readonly { label: string; value: string }[],
  value: string,
) => options.find((option) => option.value === value)?.label

export const inboxEvents = {
  closed: ({ closed }: InboxConversation) =>
    closed ? 'resolveu a conversa' : 'reabriu a conversa',
  owner: ({ owner }: InboxConversation) =>
    owner
      ? `atribuiu a conversa para ${labelOf(inboxAgents, owner)}`
      : 'deixou a conversa sem agente',
  priority: ({ priority }: InboxConversation) =>
    `mudou a prioridade para ${vocabulary.priority[priority ?? 'none']}`,
  tags: ({ tags }: InboxConversation) =>
    tags.length > 0 ? `mudou as tags para ${tags.join(', ')}` : 'tirou as tags',
  team: ({ team }: InboxConversation) =>
    team
      ? `mandou a conversa para ${labelOf(inboxTeams, team)}`
      : 'tirou a conversa da equipe',
}

const contactTexts = customerConversation1Texts.tabs.contact
const contactGroupTexts = contactTexts.sections.contact.group
const conversationGroupTexts = contactTexts.sections.conversation.group
const priorityTexts = conversationGroupTexts.fields.priority
const historyTexts = customerConversation1Texts.tabs.history

export const detailsIcons = {
  conversation: ChatTextIcon,
  history: ClockCounterClockwiseIcon,
  person: UserIcon,
  team: UsersThreeIcon,
}

export const detailsSchema = defineRecordPreview({
  display: 'tabs',
  tabs: [
    {
      icon: 'person',
      id: 'contact',
      label: contactTexts.label,
      sections: [
        {
          group: defineRecordGroup({
            display: 'fields',
            fields: [
              {
                icon: 'email',
                id: 'email',
                kind: 'email',
                label: contactGroupTexts.fields.email.label,
              },
              {
                icon: 'phone',
                id: 'phone',
                kind: 'phone',
                label: contactGroupTexts.fields.phone.label,
              },
              {
                icon: 'client',
                id: 'company',
                kind: 'text',
                label: contactGroupTexts.fields.company.label,
              },
              {
                icon: 'location',
                id: 'location',
                kind: 'text',
                label: contactGroupTexts.fields.location.label,
              },
            ],
            title: contactGroupTexts.title,
          }),
          id: 'contact',
          kind: 'group',
        },
        {
          group: defineRecordGroup({
            display: 'fields',
            fields: [
              {
                icon: 'person',
                id: 'owner',
                kind: 'person',
                label: conversationGroupTexts.fields.owner.label,
                placeholder: conversationGroupTexts.fields.owner.placeholder,
              },
              {
                icon: 'team',
                id: 'team',
                kind: 'select',
                label: conversationGroupTexts.fields.team.label,
              },
              {
                icon: 'priority',
                id: 'priority',
                kind: 'select',
                label: priorityTexts.label,
                options: [
                  {
                    appearance: { kind: 'priority', value: 'urgent' },
                    label: priorityTexts.options.urgent.label,
                    value: 'urgent',
                  },
                  {
                    appearance: { kind: 'priority', value: 'high' },
                    label: priorityTexts.options.high.label,
                    value: 'high',
                  },
                  {
                    appearance: { kind: 'priority', value: 'medium' },
                    label: priorityTexts.options.medium.label,
                    value: 'medium',
                  },
                  {
                    appearance: { kind: 'priority', value: 'low' },
                    label: priorityTexts.options.low.label,
                    value: 'low',
                  },
                ],
                placeholder: priorityTexts.placeholder,
              },
              {
                icon: 'tags',
                id: 'tags',
                kind: 'tags',
                label: conversationGroupTexts.fields.tags.label,
              },
              {
                icon: 'schedule',
                id: 'createdAt',
                kind: 'dateTime',
                label: conversationGroupTexts.fields.createdAt.label,
              },
            ],
            title: conversationGroupTexts.title,
          }),
          id: 'conversation',
          kind: 'group',
        },
      ],
    },
    {
      icon: 'history',
      id: 'history',
      label: historyTexts.label,
      sections: [
        {
          group: defineRecordGroup({
            display: 'list',
            icon: 'conversation',
            iconVariant: 'plain',
            labels: historyTexts.sections.history.group.labels,
            title: historyTexts.sections.history.group.title,
          }),
          id: 'history',
          kind: 'group',
        },
      ],
    },
  ],
})

export const inboxContacts: Readonly<Record<string, InboxContact>> = {
  camila: {
    company: 'Ateliê Horizonte',
    email: 'camila@ateliehorizonte.com.br',
    imageUrl: avatarUrl('Camila Ferraz'),
    location: 'Belo Horizonte, MG',
    name: 'Camila Ferraz',
    phone: '+5531988887777',
  },
  rafael: {
    company: 'Café do Porto',
    email: 'rafael@cafedoporto.com.br',
    location: 'Santos, SP',
    name: 'Rafael Nogueira',
    phone: '+5513977776666',
  },
  bianca: {
    company: 'Studio Lumen',
    email: 'bianca@studiolumen.com.br',
    imageUrl: avatarUrl('Bianca Tavares'),
    location: 'Recife, PE',
    name: 'Bianca Tavares',
    phone: '+5581966665555',
  },
  otavio: {
    company: 'Oliveira Reformas',
    email: 'contato@oliveirareformas.com.br',
    location: 'Curitiba, PR',
    name: 'Otávio Oliveira',
    phone: '+5541955554444',
  },
  lia: {
    company: 'Padaria Aurora',
    email: 'lia@padariaaurora.com.br',
    imageUrl: avatarUrl('Lia Monteiro'),
    location: 'São Paulo, SP',
    name: 'Lia Monteiro',
    phone: '+5511944443333',
  },
  henrique: {
    company: 'Verde Vivo Jardins',
    email: 'henrique@verdevivo.com.br',
    location: 'Campinas, SP',
    name: 'Henrique Sales',
    phone: '+5519933332222',
  },
}

export const inboxConversations: readonly InboxConversation[] = [
  {
    channel: 'whatsapp',
    closed: false,
    contactId: 'camila',
    createdAt: '2026-11-17T19:42:00.000Z',
    id: 'camila-entrega',
    inbox: 'WhatsApp Loja',
    messages: [
      {
        at: '2026-11-17T19:42:00.000Z',
        id: 'camila-1',
        kind: 'customer',
        text: 'Oi! Meu pedido 4821 era para ter chegado ontem e o rastreio não muda desde sexta.',
      },
      {
        at: '2026-11-17T19:43:00.000Z',
        id: 'camila-2',
        kind: 'customer',
        text: 'São as caixas do evento de sábado, preciso muito delas.',
      },
      {
        at: '2026-11-17T19:50:00.000Z',
        id: 'camila-3',
        kind: 'event',
        text: 'Júlia Prado atribuiu a conversa para Marina Costa',
      },
      {
        at: '2026-11-17T19:58:00.000Z',
        author: 'Marina Costa',
        delivery: 'read',
        id: 'camila-4',
        kind: 'reply',
        text: 'Oi, Camila! Já abri um chamado com a transportadora e volto amanhã cedo com a posição.',
      },
      {
        at: '2026-11-18T12:05:00.000Z',
        author: 'Bruno Lima',
        id: 'camila-5',
        kind: 'note',
        text: 'A transportadora achou as caixas em Contagem. Dá para reenviar hoje por motoboy, já aprovei o custo.',
      },
      {
        at: '2026-11-18T12:07:00.000Z',
        id: 'camila-6',
        kind: 'event',
        text: 'Bruno Lima mudou a prioridade para Alta',
      },
      {
        at: '2026-11-18T12:20:00.000Z',
        author: 'Marina Costa',
        delivery: 'delivered',
        id: 'camila-7',
        kind: 'reply',
        text: 'Bom dia, Camila! Encontramos as caixas. Elas saem hoje de motoboy e chegam até as 18h. Pode receber nesse horário?',
      },
      {
        at: '2026-11-18T13:41:00.000Z',
        id: 'camila-8',
        kind: 'customer',
        text: 'Que alívio! Pode sim, fico no ateliê até as 19h.',
      },
    ],
    owner: 'marina',
    priority: 'high',
    tags: ['entrega', 'cliente vip'],
    team: 'delivery',
    unreadCount: 0,
  },
  {
    channel: 'instagram',
    closed: false,
    contactId: 'bianca',
    createdAt: '2026-11-18T13:10:00.000Z',
    id: 'bianca-tamanho',
    inbox: 'Instagram',
    messages: [
      {
        at: '2026-11-18T13:10:00.000Z',
        id: 'bianca-1',
        kind: 'customer',
        text: 'Vi o post das luminárias. Ainda tem a de cobre?',
      },
      {
        at: '2026-11-18T13:12:00.000Z',
        id: 'bianca-2',
        kind: 'customer',
        text: 'E entregam em Recife?',
      },
    ],
    owner: null,
    priority: null,
    tags: ['dúvida'],
    team: 'support',
    unreadCount: 2,
  },
  {
    channel: 'email',
    closed: false,
    contactId: 'otavio',
    createdAt: '2026-11-17T14:30:00.000Z',
    id: 'otavio-boleto',
    inbox: 'Financeiro',
    messages: [
      {
        at: '2026-11-17T14:30:00.000Z',
        id: 'otavio-1',
        kind: 'customer',
        text: 'Boa tarde. O boleto de novembro veio com o valor do plano antigo. Conseguem emitir outro?\n\nAtenciosamente,\nOtávio Oliveira',
      },
      {
        at: '2026-11-17T17:05:00.000Z',
        author: 'Marina Costa',
        delivery: 'sent',
        id: 'otavio-2',
        kind: 'reply',
        text: 'Boa tarde, Otávio. Pedi a segunda via ao financeiro e envio por aqui ainda hoje.',
      },
      {
        at: '2026-11-18T11:15:00.000Z',
        author: 'Marina Costa',
        id: 'otavio-3',
        kind: 'note',
        text: 'Falta o financeiro confirmar o desconto da mudança de plano.',
      },
    ],
    owner: 'marina',
    priority: 'medium',
    tags: ['cobrança'],
    team: 'billing',
    unreadCount: 0,
  },
  {
    channel: 'messenger',
    closed: false,
    contactId: 'rafael',
    createdAt: '2026-11-17T21:20:00.000Z',
    id: 'rafael-troca',
    inbox: 'Facebook',
    messages: [
      {
        at: '2026-11-17T21:20:00.000Z',
        id: 'rafael-1',
        kind: 'customer',
        text: 'A cafeteira chegou com a tampa quebrada. Como faço a troca?',
      },
      {
        at: '2026-11-17T21:34:00.000Z',
        author: 'Bruno Lima',
        delivery: 'read',
        id: 'rafael-2',
        kind: 'reply',
        text: 'Sinto muito, Rafael! Me manda uma foto da tampa e do número de série, por favor?',
      },
    ],
    owner: 'bruno',
    priority: 'medium',
    tags: ['troca'],
    team: 'delivery',
    unreadCount: 0,
  },
  {
    channel: 'website',
    closed: false,
    contactId: 'lia',
    createdAt: '2026-11-16T15:00:00.000Z',
    id: 'lia-plano',
    inbox: 'Chat do site',
    messages: [
      {
        at: '2026-11-16T15:00:00.000Z',
        id: 'lia-1',
        kind: 'customer',
        text: 'Olá, qual a diferença entre o plano mensal e o anual?',
      },
      {
        at: '2026-11-16T15:06:00.000Z',
        author: 'Júlia Prado',
        delivery: 'failed',
        id: 'lia-2',
        kind: 'reply',
        text: 'Oi, Lia! O anual tem dois meses de desconto e frete grátis em todos os pedidos.',
      },
    ],
    owner: 'julia',
    priority: 'low',
    tags: [],
    team: 'support',
    unreadCount: 0,
  },
  {
    channel: 'whatsapp',
    closed: false,
    contactId: 'henrique',
    createdAt: '2026-11-15T12:00:00.000Z',
    id: 'henrique-orcamento',
    inbox: 'WhatsApp Loja',
    messages: [
      {
        at: '2026-11-15T12:00:00.000Z',
        id: 'henrique-1',
        kind: 'customer',
        text: 'Bom dia, vocês fazem orçamento para 40 vasos?',
      },
    ],
    owner: null,
    priority: null,
    tags: ['dúvida'],
    team: null,
    unreadCount: 1,
  },
  {
    channel: 'email',
    closed: true,
    contactId: 'camila',
    createdAt: '2026-10-06T13:00:00.000Z',
    id: 'camila-nota-fiscal',
    inbox: 'Financeiro',
    messages: [
      {
        at: '2026-10-06T13:00:00.000Z',
        id: 'camila-nf-1',
        kind: 'customer',
        text: 'Preciso da nota fiscal do pedido 4590 no CNPJ do ateliê.',
      },
      {
        at: '2026-10-06T13:40:00.000Z',
        author: 'Júlia Prado',
        delivery: 'read',
        id: 'camila-nf-2',
        kind: 'reply',
        text: 'Oi, Camila! A nota corrigida segue em anexo.',
      },
      {
        at: '2026-10-06T14:10:00.000Z',
        id: 'camila-nf-3',
        kind: 'event',
        text: 'Júlia Prado resolveu a conversa',
      },
    ],
    owner: 'julia',
    priority: 'low',
    tags: ['cobrança'],
    team: 'billing',
    unreadCount: 0,
  },
  {
    channel: 'instagram',
    closed: true,
    contactId: 'camila',
    createdAt: '2026-08-21T18:00:00.000Z',
    id: 'camila-cores',
    inbox: 'Instagram',
    messages: [
      {
        at: '2026-08-21T18:00:00.000Z',
        id: 'camila-cores-1',
        kind: 'customer',
        text: 'As caixas kraft vêm em outras cores?',
      },
      {
        at: '2026-08-21T18:22:00.000Z',
        author: 'Marina Costa',
        delivery: 'read',
        id: 'camila-cores-2',
        kind: 'reply',
        text: 'Vêm sim! Hoje temos natural, preta e branca.',
      },
    ],
    owner: 'marina',
    priority: null,
    tags: ['dúvida'],
    team: 'support',
    unreadCount: 0,
  },
]
