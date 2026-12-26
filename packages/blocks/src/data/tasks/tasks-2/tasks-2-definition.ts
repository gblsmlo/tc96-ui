import { extendCollection } from '@tc96/patterns/collection/core'
import { tasksDefinition } from '../shared/tasks-definition'

export const tasks2Definition = extendCollection(
  { ...tasksDefinition, key: 'tasks-2' },
  {
    change: { create: { options: ['task'] } },
    remove: { layouts: ['datatable'] },
  },
)
