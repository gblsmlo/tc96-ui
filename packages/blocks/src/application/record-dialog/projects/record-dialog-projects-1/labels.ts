import {
  priorityLabels,
  propertyLabels,
  statusLabels,
} from '@tc96/primitives/lib/vocabulary'
import type { RecordDialogProjects1Labels } from './types'

export const defaultRecordDialogProjects1Labels: RecordDialogProjects1Labels = {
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

export function resolveRecordDialogProjects1Labels(
  labels: Partial<RecordDialogProjects1Labels> | undefined,
): RecordDialogProjects1Labels {
  const base = defaultRecordDialogProjects1Labels
  return { ...base, ...labels, date: { ...base.date, ...labels?.date } }
}
