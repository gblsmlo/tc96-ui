import { PencilSimpleIcon, PushPinIcon, TrashIcon } from '@phosphor-icons/react'
import type {
  ChatInit4Conversation,
  ChatInit4ConversationAction,
} from '@tc96/blocks/ai-agents/chat-init/chat-init-4'

export const historyConversations: ChatInit4Conversation[] = [
  {
    createdAt: '2026-12-26T14:20:00Z',
    href: '#churn',
    id: 'churn',
    title: 'Churn por plano no trimestre',
  },
  {
    createdAt: '2026-12-24T18:05:00Z',
    href: '#pauta',
    id: 'pauta',
    title: 'Pauta da reunião de produto',
  },
  {
    createdAt: '2026-12-23T12:40:00Z',
    href: '#boas-vindas',
    id: 'boas-vindas',
    title: 'E-mail de boas-vindas para clientes do Pro',
  },
  {
    createdAt: '2026-12-19T16:10:00Z',
    href: '#fluxo-caixa',
    id: 'fluxo-caixa',
    title: 'Fluxo de caixa de janeiro',
  },
  {
    createdAt: '2026-12-15T13:30:00Z',
    href: '#contrato',
    id: 'contrato',
    title: 'Resumo do contrato com a Aurora Foods',
  },
  {
    createdAt: '2026-12-12T17:45:00Z',
    href: '#metas',
    id: 'metas',
    title: 'Metas do time para o próximo trimestre',
  },
  {
    createdAt: '2026-12-10T11:15:00Z',
    href: '#suporte',
    id: 'suporte',
    title: 'Respostas prontas para o suporte',
  },
  {
    createdAt: '2026-12-08T14:00:00Z',
    href: '#precos',
    id: 'precos',
    title: 'Comparação de preços com concorrentes',
  },
  {
    createdAt: '2026-12-04T19:20:00Z',
    href: '#entrevistas',
    id: 'entrevistas',
    title: 'Roteiro de entrevistas com clientes',
  },
  {
    createdAt: '2026-12-02T13:10:00Z',
    href: '#faturas',
    id: 'faturas',
    title: 'Faturas vencidas por cliente',
  },
  {
    createdAt: '2026-11-27T16:35:00Z',
    href: '#vaga',
    id: 'vaga',
    title: 'Descrição da vaga de designer',
  },
  {
    createdAt: '2026-11-24T12:05:00Z',
    href: '#lancamento',
    id: 'lancamento',
    title: 'Plano de lançamento do aplicativo',
  },
  {
    createdAt: '2026-11-19T18:50:00Z',
    href: '#nps',
    id: 'nps',
    title: 'Comentários da última pesquisa de NPS',
  },
  {
    createdAt: '2026-11-13T14:25:00Z',
    href: '#viagem',
    id: 'viagem',
    title: 'Orçamento da viagem a Recife',
  },
]

export const historyActions: ChatInit4ConversationAction[] = [
  { icon: PushPinIcon, id: 'pin', label: 'Fixar' },
  { icon: PencilSimpleIcon, id: 'rename', label: 'Renomear' },
  { destructive: true, icon: TrashIcon, id: 'delete', label: 'Excluir' },
]
