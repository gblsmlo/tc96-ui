import type { ChecklistLabels } from '@tc96/patterns/checklist/core'

export const checklistLabels: ChecklistLabels = {
  author: 'Autor',
  clearDueDate: 'Limpar data',
  deleteItem: (title) => `Excluir ${title}`,
  draftCompleted: 'Concluir novo item',
  draftPlaceholder: 'Adicionar uma nova etapa',
  draftTitle: 'Novo item',
  dueDate: 'Prazo',
  itemTitle: (title) => `Título: ${title}`,
  noAuthor: 'Sem responsável',
  noDueDate: 'Sem prazo',
  openItem: (title) => `Abrir ${title}`,
  progress: (completed, total) =>
    `${completed} de ${total} ${total === 1 ? 'concluído' : 'concluídos'}`,
  reorderHint: 'Arraste para ordenar acima ou abaixo',
  reorderItem: (title) => `Reordenar ${title}`,
}

export const checklistPtBr = { labels: checklistLabels }

export const checklistGroupPtBr = {
  addLabel: 'Adicionar etapas',
  labels: checklistLabels,
}
