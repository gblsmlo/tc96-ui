import type {
  ChatInit6Activity,
  ChatInit6ActivityStatus,
  ChatInit6ActivityType,
} from '@tc96/blocks/ai-agents/chat-init/chat-init-6'
import { ptBRVocabularyLabels } from '@tc96/primitives/lib/vocabulary'
import { activities, activityTypes } from './chat-init-5.tsx'

const toneByType: Record<string, ChatInit6ActivityType['tone']> = {
  agent: 'info',
  approval: 'purple',
  conversation: 'neutral',
  mention: 'teal',
  task: 'warning',
}

export const activityTypesWithTone: ChatInit6ActivityType[] = activityTypes.map(
  (type) => ({ ...type, tone: toneByType[type.id] }),
)

export const activityStatuses: ChatInit6ActivityStatus[] = [
  { id: 'pending', label: 'Pendente', type: 'warning' },
  {
    id: 'in-progress',
    label: ptBRVocabularyLabels.status['in-progress'],
    type: 'run',
  },
  { id: 'done', label: ptBRVocabularyLabels.status.done, type: 'success' },
  { id: 'late', label: 'Atrasada', type: 'error' },
]

const statusById: Record<string, string> = {
  'agente-churn': 'done',
  'agente-faturas': 'late',
  'nota-aurora': 'pending',
  reembolso: 'pending',
  'tarefa-contrato': 'late',
  'tarefa-planilha': 'in-progress',
}

export const activitiesWithStatus: ChatInit6Activity[] = activities.map(
  (activity) => ({ ...activity, statusId: statusById[activity.id] }),
)
