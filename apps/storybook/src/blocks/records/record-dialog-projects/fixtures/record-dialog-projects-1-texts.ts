import {
  priorityLabels,
  propertyLabels,
  statusLabels,
} from '../../../../config/vocabulary.ts'
import type { RecordDialogProjects1Labels } from '@tc96/blocks/records/record-dialog-projects/record-dialog-projects-1/types'

const labels: RecordDialogProjects1Labels = {
  cancel: 'Cancelar',
  close: 'Fechar',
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

export const recordDialogProjects1PtBr = { labels }
