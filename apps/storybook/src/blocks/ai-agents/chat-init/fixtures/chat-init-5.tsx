import {
  ArchiveIcon,
  AtIcon,
  ChatCircleIcon,
  CheckSquareIcon,
  RobotIcon,
  SealCheckIcon,
} from '@phosphor-icons/react'
import type {
  ChatInit5Activity,
  ChatInit5ActivityAction,
  ChatInit5ActivityStatus,
  ChatInit5ActivityType,
} from '@tc96/blocks/ai-agents/chat-init/chat-init-5'
import { vocabulary as ptBRVocabularyLabels } from '@tc96/locales/pt-BR/vocabulary'

export const activityNow = new Date('2026-12-26T18:00:00Z')

export const activityTypes: ChatInit5ActivityType[] = [
  {
    icon: <SealCheckIcon aria-hidden="true" />,
    id: 'approval',
    label: 'Aprovações',
    tone: 'purple',
  },
  {
    icon: <AtIcon aria-hidden="true" />,
    id: 'mention',
    label: 'Menções',
    tone: 'teal',
  },
  {
    icon: <CheckSquareIcon aria-hidden="true" />,
    id: 'task',
    label: 'Tarefas',
    tone: 'warning',
  },
  {
    icon: <RobotIcon aria-hidden="true" />,
    id: 'agent',
    label: 'Agentes',
    tone: 'info',
  },
  {
    icon: <ChatCircleIcon aria-hidden="true" />,
    id: 'conversation',
    label: 'Conversas',
    tone: 'neutral',
  },
]

export const activityStatuses: ChatInit5ActivityStatus[] = [
  { id: 'pending', label: 'Pendente', type: 'warning' },
  {
    id: 'in-progress',
    label: ptBRVocabularyLabels.status['in-progress'],
    type: 'run',
  },
  { id: 'done', label: ptBRVocabularyLabels.status.done, type: 'success' },
  { id: 'late', label: 'Atrasada', type: 'error' },
]

const activity = (
  id: string,
  typeId: string,
  createdAt: string,
  title: string,
  state: Pick<ChatInit5Activity, 'statusId' | 'unread'> = {},
): ChatInit5Activity => ({
  createdAt,
  href: `#${id}`,
  id,
  title,
  typeId,
  ...state,
})

export const activities: ChatInit5Activity[] = [
  activity(
    'nota-aurora',
    'approval',
    '2026-12-26T17:48:00Z',
    'Aprovar a nota da Aurora Foods, R$ 8.900',
    { statusId: 'pending', unread: true },
  ),
  activity(
    'mencao-metas',
    'mention',
    '2026-12-26T17:15:00Z',
    'Rafael citou você em Metas do trimestre',
    { unread: true },
  ),
  activity(
    'agente-churn',
    'agent',
    '2026-12-26T16:02:00Z',
    'O agente de dados terminou o relatório de churn',
    { statusId: 'done', unread: true },
  ),
  activity(
    'churn',
    'conversation',
    '2026-12-26T14:20:00Z',
    'Churn por plano no trimestre',
  ),
  activity(
    'tarefa-planilha',
    'task',
    '2026-12-26T12:30:00Z',
    'Revisar o modelo de planilha até segunda',
    { statusId: 'in-progress' },
  ),
  activity(
    'reembolso',
    'approval',
    '2026-12-25T20:10:00Z',
    'Aprovar o reembolso da Camila, R$ 312',
    { statusId: 'pending', unread: true },
  ),
  activity(
    'pauta',
    'conversation',
    '2026-12-25T18:05:00Z',
    'Pauta da reunião de produto',
  ),
  activity(
    'mencao-vaga',
    'mention',
    '2026-12-24T15:40:00Z',
    'Júlia citou você na vaga de designer',
  ),
  activity(
    'agente-faturas',
    'agent',
    '2026-12-23T11:00:00Z',
    'O agente financeiro encontrou 4 faturas vencidas',
    { statusId: 'late' },
  ),
  activity(
    'tarefa-contrato',
    'task',
    '2026-12-22T13:20:00Z',
    'Responder a renovação do contrato',
    { statusId: 'late' },
  ),
]

export const activityActions: ChatInit5ActivityAction[] = [
  { icon: ArchiveIcon, id: 'archive', label: 'Arquivar' },
]
