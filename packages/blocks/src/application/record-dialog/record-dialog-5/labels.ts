import {
  priorityLabels,
  propertyLabels,
  statusLabels,
} from '@tc96/primitives/lib/vocabulary'
import type { RecordDialog5Labels } from './types'

export const defaultRecordDialog5Labels: RecordDialog5Labels = {
  bodyLabel: 'Conteúdo da nota',
  bodyPlaceholder: 'Comece a escrever sua nota',
  copyLink: 'Copiar link',
  create: 'Criar nota',
  creating: 'Salvando',
  editTitle: 'Editar nota',
  newTitle: 'Nova nota',
  priority: propertyLabels.priority,
  priorityHigh: priorityLabels.high,
  priorityLow: priorityLabels.low,
  priorityMedium: priorityLabels.medium,
  priorityNone: priorityLabels.none,
  priorityUrgent: priorityLabels.urgent,
  responsible: propertyLabels.owner,
  save: 'Salvar nota',
  saveFailed: 'Não foi possível salvar.',
  saving: 'Salvando',
  status: propertyLabels.status,
  statusBacklog: statusLabels.backlog,
  statusCanceled: statusLabels.canceled,
  statusCompleted: statusLabels.done,
  statusInProgress: statusLabels['in-progress'],
  statusPlanned: statusLabels.todo,
  titleLabel: 'Título da nota',
  titlePlaceholder: 'Nota sem título',
}

export function resolveRecordDialog5Labels(
  labels: Partial<RecordDialog5Labels> | undefined,
): RecordDialog5Labels {
  return { ...defaultRecordDialog5Labels, ...labels }
}
