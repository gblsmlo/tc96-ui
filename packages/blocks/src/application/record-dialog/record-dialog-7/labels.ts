import {
  priorityLabels,
  propertyLabels,
  statusLabels,
} from '@tc96/primitives/lib/vocabulary'
import type { RecordDialog7Labels } from './types'

export const defaultRecordDialog7Labels: RecordDialog7Labels = {
  cancel: 'Cancelar',
  createMore: 'Criar mais',
  date: { clear: 'Limpar data', fallback: 'Sem data' },
  description: 'Descrição',
  descriptionPlaceholder: 'Adicionar descrição...',
  lead: propertyLabels.owner,
  moreProperties: 'Mais propriedades',
  openAsPage: 'Abrir como página',
  priority: propertyLabels.priority,
  priorityHigh: priorityLabels.high,
  priorityLow: priorityLabels.low,
  priorityMedium: priorityLabels.medium,
  priorityNone: priorityLabels.none,
  priorityUrgent: priorityLabels.urgent,
  repos: 'Repositórios',
  saveFailed: 'Não foi possível salvar.',
  startDate: 'Data de início',
  status: propertyLabels.status,
  statusBacklog: statusLabels.backlog,
  statusCanceled: statusLabels.canceled,
  statusCompleted: statusLabels.done,
  statusInProgress: statusLabels['in-progress'],
  statusPlanned: statusLabels.todo,
  submit: 'Criar projeto',
  submitting: 'Criando',
  targetDate: 'Data alvo',
  title: 'Título',
  titleAncestor: 'Projetos',
  titleLabel: 'Título do projeto',
  titlePlaceholder: 'Título do projeto',
  titleText: 'Novo projeto',
}

export function resolveRecordDialog7Labels(
  labels: Partial<RecordDialog7Labels> | undefined,
): RecordDialog7Labels {
  const base = defaultRecordDialog7Labels
  return { ...base, ...labels, date: { ...base.date, ...labels?.date } }
}
