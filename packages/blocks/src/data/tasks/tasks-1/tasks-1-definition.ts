import { extendCollection } from '@tc96/patterns/collection/core'
import { tasksDefinition } from '../shared/tasks-definition'

export const tasks1Definition = extendCollection(
  { ...tasksDefinition, key: 'tasks-1' },
  {
    change: { create: { options: ['task'] } },
    remove: { layouts: ['list'] },
  },
)
