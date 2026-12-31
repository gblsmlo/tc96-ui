import {
  ArchiveIcon,
  AtIcon,
  ChatCircleIcon,
  CheckSquareIcon,
  RobotIcon,
  SealCheckIcon,
} from '@phosphor-icons/react'
import { propertyToneColor } from '@tc96/core/property-tone'
import { vocabulary } from '@tc96/locales/pt-BR/vocabulary'
import type { StatusType } from '@tc96/patterns'
import type { ReactNode } from 'react'

export interface ActivityType {
  color: string
  icon: ReactNode
  id: string
  label: string
}

export interface Activity {
  createdAt: string
  href: string
  id: string
  status?: { id: string; label: string; type: StatusType }
  title: string
  type: ActivityType
  unread: boolean
  when: string
}

export const activityTypes = {
  approval: {
    color: propertyToneColor.purple,
    icon: <SealCheckIcon aria-hidden="true" />,
    id: 'approval',
    label: 'Aprovações',
  },
  mention: {
    color: propertyToneColor.teal,
    icon: <AtIcon aria-hidden="true" />,
    id: 'mention',
    label: 'Menções',
  },
  task: {
    color: propertyToneColor.warning,
    icon: <CheckSquareIcon aria-hidden="true" />,
    id: 'task',
    label: 'Tarefas',
  },
  agent: {
    color: propertyToneColor.info,
    icon: <RobotIcon aria-hidden="true" />,
    id: 'agent',
    label: 'Agentes',
  },
  conversation: {
    color: propertyToneColor.neutral,
    icon: <ChatCircleIcon aria-hidden="true" />,
    id: 'conversation',
    label: 'Conversas',
  },
}

export const activityStatuses = {
  pending: { id: 'pending', label: 'Pendente', type: 'warning' },
  inProgress: {
    id: 'in-progress',
    label: vocabulary.status['in-progress'],
    type: 'run',
  },
  done: { id: 'done', label: vocabulary.status.done, type: 'success' },
  late: { id: 'late', label: 'Atrasada', type: 'error' },
} as const

export const activities: Activity[] = [
  {
    createdAt: '2026-12-26T17:48:00Z',
    href: '#nota-aurora',
    id: 'nota-aurora',
    status: activityStatuses.pending,
    title: 'Aprovar a nota da Aurora Foods, R$ 8.900',
    type: activityTypes.approval,
    unread: true,
    when: 'há 12 minutos',
  },
  {
    createdAt: '2026-12-26T17:15:00Z',
    href: '#mencao-metas',
    id: 'mencao-metas',
    title: 'Rafael citou você em Metas do trimestre',
    type: activityTypes.mention,
    unread: true,
    when: 'há 45 minutos',
  },
  {
    createdAt: '2026-12-26T16:02:00Z',
    href: '#agente-churn',
    id: 'agente-churn',
    status: activityStatuses.done,
    title: 'O agente de dados terminou o relatório de churn',
    type: activityTypes.agent,
    unread: true,
    when: 'há 2 horas',
  },
  {
    createdAt: '2026-12-26T14:20:00Z',
    href: '#churn',
    id: 'churn',
    title: 'Churn por plano no trimestre',
    type: activityTypes.conversation,
    unread: false,
    when: 'há 4 horas',
  },
  {
    createdAt: '2026-12-26T12:30:00Z',
    href: '#tarefa-planilha',
    id: 'tarefa-planilha',
    status: activityStatuses.inProgress,
    title: 'Revisar o modelo de planilha até segunda',
    type: activityTypes.task,
    unread: false,
    when: 'há 5 horas',
  },
  {
    createdAt: '2026-12-25T20:10:00Z',
    href: '#reembolso',
    id: 'reembolso',
    status: activityStatuses.pending,
    title: 'Aprovar o reembolso da Camila, R$ 312',
    type: activityTypes.approval,
    unread: true,
    when: 'há 22 horas',
  },
  {
    createdAt: '2026-12-25T18:05:00Z',
    href: '#pauta',
    id: 'pauta',
    title: 'Pauta da reunião de produto',
    type: activityTypes.conversation,
    unread: false,
    when: 'ontem',
  },
  {
    createdAt: '2026-12-24T15:40:00Z',
    href: '#mencao-vaga',
    id: 'mencao-vaga',
    title: 'Júlia citou você na vaga de designer',
    type: activityTypes.mention,
    unread: false,
    when: 'anteontem',
  },
  {
    createdAt: '2026-12-23T11:00:00Z',
    href: '#agente-faturas',
    id: 'agente-faturas',
    status: activityStatuses.late,
    title: 'O agente financeiro encontrou 4 faturas vencidas',
    type: activityTypes.agent,
    unread: false,
    when: 'há 3 dias',
  },
  {
    createdAt: '2026-12-22T13:20:00Z',
    href: '#tarefa-contrato',
    id: 'tarefa-contrato',
    status: activityStatuses.late,
    title: 'Responder a renovação do contrato',
    type: activityTypes.task,
    unread: false,
    when: 'há 4 dias',
  },
]

export const activityActions = [
  { icon: ArchiveIcon, id: 'archive', label: 'Arquivar' },
]
