import type { PatternTexts } from '@tc96/patterns/locale/types'

export const checklist: PatternTexts['checklist'] = {
  addSteps: 'Adicionar etapas',
  author: 'Autor',
  clearDueDate: 'Limpar data',
  deleteItem: (title) => `Excluir ${title}`,
  draftCompleted: 'Concluir novo item',
  draftPlaceholder: 'Adicionar uma nova etapa',
  draftTitle: 'Novo item',
  dueDate: 'Prazo',
  itemTitle: (title) => `Título: ${title}`,
  noAuthor: 'Sem autor',
  noDueDate: 'Sem prazo',
  openItem: (title) => `Abrir ${title}`,
  progress: (completed, total) =>
    `${completed} de ${total} ${total === 1 ? 'concluído' : 'concluídos'}`,
  reorderHint: 'Arraste para ordenar acima ou abaixo',
  reorderItem: (title) => `Reordenar ${title}`,
}
