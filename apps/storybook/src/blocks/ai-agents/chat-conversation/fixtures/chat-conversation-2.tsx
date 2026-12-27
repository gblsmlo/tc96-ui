import {
  ClockIcon,
  FolderIcon,
  GearIcon,
  PencilSimpleIcon,
  TrashIcon,
} from '@phosphor-icons/react'
import type {
  ChatConversation2Chat,
  ChatConversation2ChatAction,
  ChatConversation2Group,
  ChatConversation2Link,
  ChatConversation2Message,
} from '@tc96/blocks/ai-agents/chat-conversation/chat-conversation-2'
import { copilotMessages } from './chat-conversation-1.tsx'

export const copilotLinks: ChatConversation2Link[] = [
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

export const copilotFolders: ChatConversation2Group[] = [
  { id: 'finance', label: 'Financeiro' },
  { id: 'product', label: 'Produto' },
  { id: 'people', label: 'Pessoas' },
]

export const copilotStatuses: ChatConversation2Group[] = [
  { id: 'waiting', label: 'Aguardando você' },
  { id: 'running', label: 'Em andamento' },
  { id: 'done', label: 'Concluídas' },
]

export const copilotToday = new Date('2026-12-26T18:00:00Z')

const chat = (
  id: string,
  title: string,
  updatedAt: string,
  options: Pick<ChatConversation2Chat, 'folderId' | 'pinned' | 'statusId'> = {},
): ChatConversation2Chat => ({
  ...options,
  href: `#${id}`,
  id,
  title,
  updatedAt,
})

export const copilotChats: ChatConversation2Chat[] = [
  chat('churn', 'Churn por plano no trimestre', '2026-12-26T14:20:00Z', {
    folderId: 'product',
    pinned: true,
    statusId: 'running',
  }),
  chat('pauta', 'Pauta da reunião de produto', '2026-12-26T13:05:00Z', {
    folderId: 'product',
    statusId: 'waiting',
  }),
  chat('boas-vindas', 'E-mail de boas-vindas do Pro', '2026-12-26T11:40:00Z', {
    statusId: 'done',
  }),
  chat('fluxo-caixa', 'Fluxo de caixa de janeiro', '2026-12-25T19:10:00Z', {
    folderId: 'finance',
    pinned: true,
    statusId: 'waiting',
  }),
  chat(
    'contrato',
    'Resumo do contrato com a Aurora Foods',
    '2026-12-25T16:30:00Z',
    { folderId: 'finance', statusId: 'done' },
  ),
  chat('metas', 'Metas do próximo trimestre', '2026-12-25T12:45:00Z', {
    folderId: 'product',
    statusId: 'running',
  }),
  chat('suporte', 'Respostas prontas para o suporte', '2026-12-22T11:15:00Z', {
    statusId: 'done',
  }),
  chat('faturas', 'Faturas vencidas por cliente', '2026-12-18T13:10:00Z', {
    folderId: 'finance',
    statusId: 'waiting',
  }),
  chat('vaga', 'Descrição da vaga de designer', '2026-12-15T16:35:00Z', {
    folderId: 'people',
    statusId: 'done',
  }),
  chat(
    'entrevistas',
    'Roteiro de entrevistas com clientes',
    '2026-12-11T19:20:00Z',
    { folderId: 'product' },
  ),
  chat('nps', 'Comentários da última pesquisa de NPS', '2026-12-04T18:50:00Z', {
    statusId: 'done',
  }),
]

export const copilotChatActions: ChatConversation2ChatAction[] = [
  { icon: PencilSimpleIcon, id: 'rename', label: 'Renomear' },
  { destructive: true, icon: TrashIcon, id: 'delete', label: 'Excluir' },
]

const exchange = (
  id: string,
  agentId: string,
  question: string,
  answer: string,
): ChatConversation2Message[] => [
  { id: `${id}-question`, role: 'user', text: question },
  { agentId, id: `${id}-answer`, role: 'assistant', text: answer },
]

export const copilotThreads: Record<
  string,
  readonly ChatConversation2Message[]
> = {
  churn: copilotMessages,
  pauta: exchange(
    'pauta',
    'support',
    'Monte a pauta da reunião de produto de segunda.',
    'Sugiro três blocos, em 45 minutos:\n\n1. Importação de dados: o que muda na tela de erro (20 min).\n\n2. Convite da equipe: revisar o protótipo (15 min).\n\n3. Decisões e responsáveis (10 min).',
  ),
  'boas-vindas': exchange(
    'boas-vindas',
    'support',
    'Escreva o e-mail de boas-vindas para quem assina o Pro.',
    'Assunto: Seu Pro está pronto\n\nOlá! Sua conta já tem os recursos do Pro. Comece importando a sua planilha: leva cerca de dois minutos.\n\nSe travar em algum passo, responda este e-mail. Uma pessoa do time ajuda você.',
  ),
  'fluxo-caixa': exchange(
    'fluxo-caixa',
    'finance',
    'Como fica o caixa de janeiro?',
    'Janeiro deve fechar com R$ 182.400 em caixa.\n\nEntram R$ 96.000 e saem R$ 81.300. A semana do dia 12 é a mais apertada, porque a folha vence antes das maiores faturas.',
  ),
  contrato: exchange(
    'contrato',
    'finance',
    'Resuma o contrato com a Aurora Foods.',
    'O contrato vale por 24 meses e renova sozinho se ninguém avisar com 60 dias de antecedência.\n\nO valor é de R$ 8.900 por mês, com reajuste anual pelo IPCA. A multa por saída antecipada é de duas mensalidades.',
  ),
  metas: exchange(
    'metas',
    'data',
    'Quais metas fazem sentido para o próximo trimestre?',
    'Duas metas cobrem o que mais pesa hoje:\n\n1. Levar a primeira importação em até 24 horas de 41% para 60%.\n\n2. Baixar o churn do Básico de 7,8% para 5%.',
  ),
}

export const otherThread = (title: string): ChatConversation2Message[] =>
  exchange(
    'other',
    'data',
    title,
    'Separei os pontos principais e posso detalhar qualquer um deles.\n\nSe quiser, anexe um arquivo para eu usar os seus dados na resposta.',
  )
