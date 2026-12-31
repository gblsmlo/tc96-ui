import {
  ChartBarIcon,
  ChatsIcon,
  ClockIcon,
  FolderIcon,
  GearIcon,
  PencilSimpleIcon,
  TrashIcon,
  UsersIcon,
  WalletIcon,
} from '@phosphor-icons/react'
import { chatConversation2Labels } from '@tc96/locales/pt-BR/blocks/ai-agents/chat-conversation'
import type { ShellNavGroup } from '@tc96/patterns'
import {
  agents,
  copilotMessages,
  exchange,
  type ThreadMessage,
} from './chat-conversation-1.tsx'

export const workspaces = [
  { description: 'Plano anual', id: 'north', name: 'Equipe Norte' },
]

export const navigation: ShellNavGroup[] = [
  {
    items: [
      {
        active: true,
        href: '#conversas',
        icon: <ChatsIcon aria-hidden="true" />,
        title: 'Copiloto',
      },
      {
        href: '#relatorios',
        icon: <ChartBarIcon aria-hidden="true" />,
        title: 'Relatórios',
      },
      {
        href: '#financeiro',
        icon: <WalletIcon aria-hidden="true" />,
        title: 'Financeiro',
      },
      {
        href: '#clientes',
        icon: <UsersIcon aria-hidden="true" />,
        title: 'Clientes',
      },
      {
        href: '#configuracoes',
        icon: <GearIcon aria-hidden="true" />,
        title: 'Configurações',
      },
    ],
  },
]

export const copilotLinks = [
  {
    href: '#projetos',
    icon: <FolderIcon aria-hidden="true" />,
    id: 'projects',
    label: 'Projetos',
  },
  {
    href: '#agendadas',
    icon: <ClockIcon aria-hidden="true" />,
    id: 'scheduled',
    label: 'Agendadas',
  },
  {
    href: '#configuracoes',
    icon: <GearIcon aria-hidden="true" />,
    id: 'settings',
    label: 'Configurações',
  },
]

export type ChatGrouping = 'date' | 'folder' | 'none' | 'status'

export const chatGroups: Record<
  ChatGrouping,
  readonly { id: string; label: string }[]
> = {
  date: [
    { id: 'today', label: chatConversation2Labels.today },
    { id: 'yesterday', label: chatConversation2Labels.yesterday },
    { id: 'older', label: chatConversation2Labels.older },
  ],
  folder: [
    { id: 'finance', label: 'Financeiro' },
    { id: 'product', label: 'Produto' },
    { id: 'people', label: 'Pessoas' },
    { id: 'none', label: chatConversation2Labels.noFolder },
  ],
  none: [{ id: 'all', label: chatConversation2Labels.chats }],
  status: [
    { id: 'waiting', label: 'Aguardando você' },
    { id: 'running', label: 'Em andamento' },
    { id: 'done', label: 'Concluídas' },
    { id: 'none', label: chatConversation2Labels.noStatus },
  ],
}

export interface Chat {
  createdAt: string
  groups: Record<ChatGrouping, string>
  href: string
  id: string
  pinned: boolean
  title: string
}

export const newChatFields = {
  createdAt: '2026-12-26T18:00:00Z',
  groups: { date: 'today', folder: 'none', none: 'all', status: 'none' },
  pinned: false,
}

export const copilotChats: Chat[] = [
  {
    createdAt: '2026-12-26T14:20:00Z',
    groups: {
      date: 'today',
      folder: 'product',
      none: 'all',
      status: 'running',
    },
    href: '#churn',
    id: 'churn',
    pinned: true,
    title: 'Churn por plano no trimestre',
  },
  {
    createdAt: '2026-12-26T13:05:00Z',
    groups: {
      date: 'today',
      folder: 'product',
      none: 'all',
      status: 'waiting',
    },
    href: '#pauta',
    id: 'pauta',
    pinned: false,
    title: 'Pauta da reunião de produto',
  },
  {
    createdAt: '2026-12-26T11:40:00Z',
    groups: { date: 'today', folder: 'none', none: 'all', status: 'done' },
    href: '#boas-vindas',
    id: 'boas-vindas',
    pinned: false,
    title: 'E-mail de boas-vindas do Pro',
  },
  {
    createdAt: '2026-12-25T19:10:00Z',
    groups: {
      date: 'yesterday',
      folder: 'finance',
      none: 'all',
      status: 'waiting',
    },
    href: '#fluxo-caixa',
    id: 'fluxo-caixa',
    pinned: true,
    title: 'Fluxo de caixa de janeiro',
  },
  {
    createdAt: '2026-12-25T16:30:00Z',
    groups: {
      date: 'yesterday',
      folder: 'finance',
      none: 'all',
      status: 'done',
    },
    href: '#contrato',
    id: 'contrato',
    pinned: false,
    title: 'Resumo do contrato com a Aurora Foods',
  },
  {
    createdAt: '2026-12-25T12:45:00Z',
    groups: {
      date: 'yesterday',
      folder: 'product',
      none: 'all',
      status: 'running',
    },
    href: '#metas',
    id: 'metas',
    pinned: false,
    title: 'Metas do próximo trimestre',
  },
  {
    createdAt: '2026-12-22T11:15:00Z',
    groups: { date: 'older', folder: 'none', none: 'all', status: 'done' },
    href: '#suporte',
    id: 'suporte',
    pinned: false,
    title: 'Respostas prontas para o suporte',
  },
  {
    createdAt: '2026-12-18T13:10:00Z',
    groups: {
      date: 'older',
      folder: 'finance',
      none: 'all',
      status: 'waiting',
    },
    href: '#faturas',
    id: 'faturas',
    pinned: false,
    title: 'Faturas vencidas por cliente',
  },
  {
    createdAt: '2026-12-15T16:35:00Z',
    groups: { date: 'older', folder: 'people', none: 'all', status: 'done' },
    href: '#vaga',
    id: 'vaga',
    pinned: false,
    title: 'Descrição da vaga de designer',
  },
  {
    createdAt: '2026-12-11T19:20:00Z',
    groups: { date: 'older', folder: 'product', none: 'all', status: 'none' },
    href: '#entrevistas',
    id: 'entrevistas',
    pinned: false,
    title: 'Roteiro de entrevistas com clientes',
  },
  {
    createdAt: '2026-12-04T18:50:00Z',
    groups: { date: 'older', folder: 'none', none: 'all', status: 'done' },
    href: '#nps',
    id: 'nps',
    pinned: false,
    title: 'Comentários da última pesquisa de NPS',
  },
]

export const copilotChatActions = [
  { icon: PencilSimpleIcon, id: 'rename', label: 'Renomear' },
  { destructive: true, icon: TrashIcon, id: 'delete', label: 'Excluir' },
]

export const copilotThreads: Record<string, ThreadMessage[]> = {
  churn: copilotMessages,
  pauta: exchange(
    'pauta',
    agents.support,
    'Monte a pauta da reunião de produto de segunda.',
    [
      'Sugiro três blocos, em 45 minutos:',
      '1. Importação de dados: o que muda na tela de erro (20 min).',
      '2. Convite da equipe: revisar o protótipo (15 min).',
      '3. Decisões e responsáveis (10 min).',
    ],
  ),
  'boas-vindas': exchange(
    'boas-vindas',
    agents.support,
    'Escreva o e-mail de boas-vindas para quem assina o Pro.',
    [
      'Assunto: Seu Pro está pronto',
      'Olá! Sua conta já tem os recursos do Pro. Comece importando a sua planilha: leva cerca de dois minutos.',
      'Se travar em algum passo, responda este e-mail. Uma pessoa do time ajuda você.',
    ],
  ),
  'fluxo-caixa': exchange(
    'fluxo-caixa',
    agents.finance,
    'Como fica o caixa de janeiro?',
    [
      'Janeiro deve fechar com R$ 182.400 em caixa.',
      'Entram R$ 96.000 e saem R$ 81.300. A semana do dia 12 é a mais apertada, porque a folha vence antes das maiores faturas.',
    ],
  ),
  contrato: exchange(
    'contrato',
    agents.finance,
    'Resuma o contrato com a Aurora Foods.',
    [
      'O contrato vale por 24 meses e renova sozinho se ninguém avisar com 60 dias de antecedência.',
      'O valor é de R$ 8.900 por mês, com reajuste anual pelo IPCA. A multa por saída antecipada é de duas mensalidades.',
    ],
  ),
  metas: exchange(
    'metas',
    agents.data,
    'Quais metas fazem sentido para o próximo trimestre?',
    [
      'Duas metas cobrem o que mais pesa hoje:',
      '1. Levar a primeira importação em até 24 horas de 41% para 60%.',
      '2. Baixar o churn do Básico de 7,8% para 5%.',
    ],
  ),
}

export const genericAnswer = [
  'Separei os pontos principais e posso detalhar qualquer um deles.',
  'Se quiser, anexe um arquivo para eu usar os seus dados na resposta.',
]
