import type {
  CustomerConversation1Channel,
  CustomerConversation1Message,
} from '@tc96/blocks/application/customer-conversation/customer-conversation-1'
import { vocabulary as ptBRVocabularyLabels } from '@tc96/locales/pt-BR/vocabulary'
import gmail from '@thesvg/icons/gmail'
import { avatarUrl } from '../../../../test-utils/avatar-url.ts'

export const now = new Date('2026-11-18T14:00:00.000Z')

export interface InboxContact {
  readonly company: string
  readonly email: string
  readonly id: string
  readonly imageUrl?: string
  readonly location: string
  readonly name: string
  readonly phone: string
}

export interface InboxConversation {
  readonly channel: string
  readonly closed: boolean
  readonly contactId: string
  readonly createdAt: string
  readonly id: string
  readonly inbox: string
  readonly messages: readonly CustomerConversation1Message[]
  readonly owner: string | null
  readonly priority: string | null
  readonly tags: readonly string[]
  readonly team: string | null
  readonly unreadCount: number
}

export const viewer = { label: 'Marina Costa', value: 'marina' }

export const agents = [
  { fallback: 'MC', ...viewer },
  { fallback: 'BL', label: 'Bruno Lima', value: 'bruno' },
  { fallback: 'JP', label: 'Júlia Prado', value: 'julia' },
]

export const teams = [
  { label: 'Atendimento', value: 'support' },
  { label: 'Financeiro', value: 'billing' },
  { label: 'Trocas e entregas', value: 'delivery' },
]

export const tags = [
  { label: 'entrega', value: 'entrega' },
  { label: 'troca', value: 'troca' },
  { label: 'cobrança', value: 'cobrança' },
  { label: 'dúvida', value: 'dúvida' },
  { label: 'cliente vip', value: 'cliente vip' },
]

export const inboxChannels: Readonly<
  Record<string, CustomerConversation1Channel>
> = {
  email: { label: 'E-mail', mark: gmail },
  website: { label: 'Site' },
}

const { state } = ptBRVocabularyLabels

export const inboxFilters = [
  {
    allLabel: 'Abertas e encerradas',
    id: 'state',
    label: ptBRVocabularyLabels.property.status,
    options: [
      { label: state.open, value: 'open' },
      { label: state.closed, value: 'closed' },
    ],
  },
  {
    allLabel: 'Todos os canais',
    id: 'channel',
    label: 'Canal',
    options: [
      { label: 'WhatsApp', value: 'whatsapp' },
      { label: 'Instagram', value: 'instagram' },
      { label: 'Messenger', value: 'messenger' },
      { label: 'E-mail', value: 'email' },
      { label: 'Site', value: 'website' },
    ],
  },
]

export const inboxSorts = [
  { label: 'Mais recentes', value: 'newest' },
  { label: 'Mais antigas', value: 'oldest' },
]

export const contacts: readonly InboxContact[] = [
  {
    company: 'Ateliê Horizonte',
    email: 'camila@ateliehorizonte.com.br',
    id: 'camila',
    imageUrl: avatarUrl('Camila Ferraz'),
    location: 'Belo Horizonte, MG',
    name: 'Camila Ferraz',
    phone: '+5531988887777',
  },
  {
    company: 'Café do Porto',
    email: 'rafael@cafedoporto.com.br',
    id: 'rafael',
    location: 'Santos, SP',
    name: 'Rafael Nogueira',
    phone: '+5513977776666',
  },
  {
    company: 'Studio Lumen',
    email: 'bianca@studiolumen.com.br',
    id: 'bianca',
    imageUrl: avatarUrl('Bianca Tavares'),
    location: 'Recife, PE',
    name: 'Bianca Tavares',
    phone: '+5581966665555',
  },
  {
    company: 'Oliveira Reformas',
    email: 'contato@oliveirareformas.com.br',
    id: 'otavio',
    location: 'Curitiba, PR',
    name: 'Otávio Oliveira',
    phone: '+5541955554444',
  },
  {
    company: 'Padaria Aurora',
    email: 'lia@padariaaurora.com.br',
    id: 'lia',
    imageUrl: avatarUrl('Lia Monteiro'),
    location: 'São Paulo, SP',
    name: 'Lia Monteiro',
    phone: '+5511944443333',
  },
  {
    company: 'Verde Vivo Jardins',
    email: 'henrique@verdevivo.com.br',
    id: 'henrique',
    location: 'Campinas, SP',
    name: 'Henrique Sales',
    phone: '+5519933332222',
  },
]

export const conversations: readonly InboxConversation[] = [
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
    unreadCount: 1,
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
