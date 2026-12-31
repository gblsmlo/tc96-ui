import {
  CreditCardIcon,
  DatabaseIcon,
  PuzzlePieceIcon,
  ShieldCheckIcon,
} from '@phosphor-icons/react'
import { support1Texts } from '@tc96/locales/pt-BR/blocks/data/support'
import { collectionType, defineCollection } from '@tc96/patterns'
import {
  defineStatusAppearance,
  priorityAppearance,
} from '@tc96/primitives/lib/vocabulary'
import { avatarUrl } from '../../../../test-utils/avatar-url.ts'
import type { CollectionRules } from '../../shared/collection-records.ts'

const ticketQueues = [
  'platform',
  'billing',
  'authentication',
  'integrations',
] as const
const ticketStatuses = ['open', 'pending', 'resolved'] as const
const ticketPriorities = ['urgent', 'high', 'medium', 'low'] as const

interface TicketRecord {
  code: string
  id: string
  openable?: boolean
  opened: string
  ownerId: string | null
  priority: (typeof ticketPriorities)[number]
  queue: (typeof ticketQueues)[number]
  requester: { company: string; imageUrl: string; name: string }
  sla: {
    caption: string
    label: string
    minutesLeft: number | null
    tone: 'breached' | 'closed' | 'healthy' | 'warning'
  }
  status: (typeof ticketStatuses)[number]
  title: string
}

export const ticketsCollection = defineCollection({
  key: 'support-tickets',
  record: {
    type: collectionType<TicketRecord>(),
    key: 'id',
    label: 'code',
    openWhen: { openable: true },
  },
  layouts: { datatable: true },
  columns: [
    { id: 'ticket', sort: 'ticket', size: 380, loading: 'title' },
    {
      id: 'requester',
      sort: 'requester',
      size: 210,
      hideable: true,
      loading: 'avatar',
    },
    { id: 'queue', sort: 'queue', size: 170, hideable: true, loading: 'badge' },
    {
      id: 'priority',
      sort: 'priority',
      size: 130,
      hideable: true,
      loading: 'badge',
    },
    { id: 'sla', sort: 'sla', size: 200, hideable: true, loading: 'title' },
    {
      id: 'status',
      sort: 'status',
      size: 140,
      hideable: true,
      loading: 'badge',
    },
  ],
  views: { saved: true },
  sorts: ['ticket', 'requester', 'queue', 'priority', 'sla', 'status'],
  filters: {
    queue: { options: ticketQueues, icon: 'queue' },
    status: { options: ticketStatuses, icon: 'status' },
  },
  actions: {
    assignOwner: { on: 'selection', choices: 'owners', icon: 'assignOwner' },
    status: {
      on: 'selection',
      choices: ticketStatuses,
      icon: 'updateStatus',
    },
  },
  events: { export: collectionType<null>(), search: collectionType<string>() },
  create: {},
  pagination: true,
  pageSizes: [10, 20, 50],
  defaults: { pageSize: 20 },
  selection: true,
  savePreference: true,
  density: true,
  labels: support1Texts.labels,
  texts: support1Texts.texts,
})

export const ticketsRules: CollectionRules<TicketRecord> = {
  definition: ticketsCollection,
  fields: {
    assignOwner: 'ownerId',
    requester: ({ requester }) => requester.name,
    sla: ({ sla }) => sla.minutesLeft,
    ticket: 'code',
  },
  groups: { priority: ticketPriorities },
}

export const ticketMatches = (
  { code, requester, title }: TicketRecord,
  search: string,
) =>
  [code, title, requester.name, requester.company]
    .join(' ')
    .toLocaleLowerCase('pt-BR')
    .includes(search.trim().toLocaleLowerCase('pt-BR'))

const queueAppearance = {
  authentication: { icon: ShieldCheckIcon, tone: 'info' },
  billing: { icon: CreditCardIcon, tone: 'warning' },
  integrations: { icon: PuzzlePieceIcon, tone: 'success' },
  platform: { icon: DatabaseIcon, tone: 'neutral' },
} as const

export const ticketQueueOptions = ticketQueues.map((value) => ({
  ...queueAppearance[value],
  label: support1Texts.labels.options.queue[value],
  value,
}))

export const ticketPriorityOptions = ticketPriorities.map((value) => ({
  ...priorityAppearance[value],
  label: support1Texts.texts.priorities[value],
  value,
}))

const ticketAppearance = defineStatusAppearance({
  open: 'todo',
  pending: 'in-review',
  resolved: 'done',
})

export const ticketStatusOptions = ticketStatuses.map((value) => ({
  ...ticketAppearance[value],
  label: support1Texts.labels.options.status[value],
  value,
}))

export const ticketCatalogs = {
  owners: [
    { id: 'maya', imageUrl: avatarUrl('Maya Pereira'), label: 'Maya Pereira' },
    {
      id: 'rafael',
      imageUrl: avatarUrl('Rafael Nunes'),
      label: 'Rafael Nunes',
    },
    {
      id: 'bianca',
      imageUrl: avatarUrl('Bianca Torres'),
      label: 'Bianca Torres',
    },
  ],
}

export const tickets: readonly TicketRecord[] = [
  {
    code: 'SUP-1831',
    id: 'sup-1831',
    opened: 'Aberto há 2 h',
    ownerId: 'maya',
    priority: 'urgent',
    queue: 'platform',
    requester: {
      company: 'Frota Atlas',
      imageUrl: avatarUrl('Teodoro Vieira'),
      name: 'Teodoro Vieira',
    },
    sla: {
      caption: 'Precisa de retorno imediato',
      label: 'Estourado há 14 min',
      minutesLeft: -14,
      tone: 'breached',
    },
    status: 'pending',
    title: 'Assinaturas de webhook param de validar só na região UE',
  },
  {
    code: 'SUP-1804',
    id: 'sup-1804',
    opened: 'Aberto ontem',
    ownerId: 'rafael',
    priority: 'low',
    queue: 'billing',
    requester: {
      company: 'Porto Claro',
      imageUrl: avatarUrl('Sofia Kimura'),
      name: 'Sofia Kimura',
    },
    sla: {
      caption: 'Sem SLA ativo',
      label: 'Encerrado',
      minutesLeft: null,
      tone: 'closed',
    },
    status: 'resolved',
    title: 'Correção de lançamento concluída e recibo de reembolso confirmado',
  },
  {
    code: 'SUP-1793',
    id: 'sup-1793',
    opened: 'Aberto há 22 min',
    ownerId: null,
    priority: 'urgent',
    queue: 'authentication',
    requester: {
      company: 'Veritas Grid',
      imageUrl: avatarUrl('Heloísa Lobo'),
      name: 'Heloísa Lobo',
    },
    sla: {
      caption: 'Prazo de resposta próximo',
      label: '18 min restantes',
      minutesLeft: 18,
      tone: 'warning',
    },
    status: 'open',
    title: 'Exportação da trilha de auditoria antes da revisão de segunda',
  },
  {
    code: 'SUP-1842',
    id: 'sup-1842',
    opened: 'Aberto há 36 min',
    ownerId: 'maya',
    priority: 'urgent',
    queue: 'authentication',
    requester: {
      company: 'Norte Labs',
      imageUrl: avatarUrl('Jorge Paiva'),
      name: 'Jorge Paiva',
    },
    sla: {
      caption: 'Prazo de resposta próximo',
      label: '28 min restantes',
      minutesLeft: 28,
      tone: 'warning',
    },
    status: 'pending',
    title: 'Login SSO falha após rotação do certificado do Okta',
  },
  {
    code: 'SUP-1822',
    id: 'sup-1822',
    opened: 'Aberto há 54 min',
    ownerId: 'rafael',
    priority: 'high',
    queue: 'billing',
    requester: {
      company: 'Litoral Capital',
      imageUrl: avatarUrl('Lena Fontes'),
      name: 'Lena Fontes',
    },
    sla: {
      caption: 'Prazo de resposta próximo',
      label: '34 min restantes',
      minutesLeft: 34,
      tone: 'warning',
    },
    status: 'open',
    title: 'PDF da fatura corporativa sai sem o endereço fiscal',
  },
  {
    code: 'SUP-1798',
    id: 'sup-1798',
    opened: 'Aberto há 1 h',
    ownerId: 'bianca',
    priority: 'high',
    queue: 'integrations',
    requester: {
      company: 'Solar HQ',
      imageUrl: avatarUrl('Elias Hartmann'),
      name: 'Elias Hartmann',
    },
    sla: {
      caption: 'Prazo de resposta próximo',
      label: '43 min restantes',
      minutesLeft: 43,
      tone: 'warning',
    },
    status: 'open',
    title: 'Instalação do Slack ignora permissões de canal ao reconectar',
  },
  {
    code: 'SUP-1810',
    id: 'sup-1810',
    opened: 'Aberto há 3 h',
    ownerId: null,
    priority: 'medium',
    queue: 'integrations',
    requester: {
      company: 'Rede Aurora',
      imageUrl: avatarUrl('Carla Mendes'),
      name: 'Carla Mendes',
    },
    sla: {
      caption: 'Prazo de resposta próximo',
      label: '52 min restantes',
      minutesLeft: 52,
      tone: 'warning',
    },
    status: 'open',
    title: 'Sincronização com o HubSpot duplica contatos novos',
  },
  {
    code: 'SUP-1787',
    id: 'sup-1787',
    opened: 'Aberto há 5 h',
    ownerId: 'bianca',
    priority: 'medium',
    queue: 'platform',
    requester: {
      company: 'Grupo Vértice',
      imageUrl: avatarUrl('Otávio Reis'),
      name: 'Otávio Reis',
    },
    sla: {
      caption: 'Dentro do prazo',
      label: '3 h restantes',
      minutesLeft: 180,
      tone: 'healthy',
    },
    status: 'pending',
    title: 'Fila de tarefas atrasa jobs agendados de madrugada',
  },
  {
    code: 'SUP-1776',
    id: 'sup-1776',
    opened: 'Aberto há 8 h',
    ownerId: 'maya',
    priority: 'low',
    queue: 'billing',
    requester: {
      company: 'Casa Prado',
      imageUrl: avatarUrl('Priscila Rocha'),
      name: 'Priscila Rocha',
    },
    sla: {
      caption: 'Dentro do prazo',
      label: '6 h restantes',
      minutesLeft: 360,
      tone: 'healthy',
    },
    status: 'open',
    title: 'Pedido de segunda via de boleto vencido',
  },
  {
    code: 'SUP-1769',
    id: 'sup-1769',
    opened: 'Aberto há 1 dia',
    ownerId: 'rafael',
    priority: 'medium',
    queue: 'authentication',
    requester: {
      company: 'Mercado Sul',
      imageUrl: avatarUrl('Gustavo Pires'),
      name: 'Gustavo Pires',
    },
    sla: {
      caption: 'Dentro do prazo',
      label: '9 h restantes',
      minutesLeft: 540,
      tone: 'healthy',
    },
    status: 'pending',
    title: 'Convites de acesso expiram antes do prazo configurado',
  },
  {
    code: 'SUP-1758',
    id: 'sup-1758',
    opened: 'Aberto há 2 dias',
    ownerId: 'bianca',
    priority: 'low',
    queue: 'platform',
    requester: {
      company: 'Ateliê Nunes',
      imageUrl: avatarUrl('Júlia Barros'),
      name: 'Júlia Barros',
    },
    sla: {
      caption: 'Dentro do prazo',
      label: '20 h restantes',
      minutesLeft: 1200,
      tone: 'healthy',
    },
    status: 'open',
    title: 'Dúvida sobre limites de requisições da API pública',
  },
]
