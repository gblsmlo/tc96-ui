import { tasks1Definition } from '@tc96/blocks/data/tasks/tasks-1/tasks-1-definition'
import { toPtBr } from '../../../../config/translate.ts'

export const tasks1DefinitionPtBr = toPtBr(tasks1Definition, {
  'No due date': 'Sem prazo',
  'labels.anyValue.priority': 'Todas',
  'labels.columns.updated': 'Atualizada',
  'labels.sorts.updated': 'Atualização',
})
