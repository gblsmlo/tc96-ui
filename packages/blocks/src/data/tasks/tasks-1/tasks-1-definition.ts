import { extendCollection } from '@tc96/patterns/collection/core'
import { tasksDefinition } from '../shared/tasks-definition'

export const tasks1Definition = extendCollection(tasksDefinition, {
  change: { create: { options: ['task'] } },
})
