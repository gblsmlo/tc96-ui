import { tasks2Definition } from '@tc96/blocks/data/tasks/tasks-2/tasks-2-definition'
import { toPtBr } from '../../../../config/translate.ts'

export const tasks2DefinitionPtBr = toPtBr(tasks2Definition, {
  'No due date': 'Sem prazo',
  'labels.anyValue.priority': 'Todas',
  'labels.columns.updated': 'Atualizada',
  'labels.sorts.updated': 'Atualização',
})
