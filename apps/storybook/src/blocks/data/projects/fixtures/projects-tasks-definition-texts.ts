import { projectsTasksDefinition } from '@tc96/blocks/data/projects/projects-tasks-definition'
import { toPtBr } from '../../../../config/translate.ts'

export const projectsTasksDefinitionPtBr = toPtBr(projectsTasksDefinition, {
  'Archived only': 'Somente arquivadas',
  'Due date': 'Vencimento',
  'Hide archived': 'Ocultar arquivadas',
  'Include archived': 'Incluir arquivadas',
  'My views': 'Minhas visualizações',
  'Save view': 'Salvar visualização',
  'labels.filters.archived': 'Arquivadas',
  'texts.archived': 'Arquivada',
  'texts.selectedCount.other': '{count} selecionadas',
})
