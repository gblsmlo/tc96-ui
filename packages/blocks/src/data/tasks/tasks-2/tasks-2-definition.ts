import { extendCollection } from '@tc96/patterns/collection/core'
import { tasksDefinition } from '../shared/tasks-definition'

export const tasks2Definition = extendCollection(
  { ...tasksDefinition, key: 'tasks-2' },
  {
    change: {
      create: { options: ['task'] },
      defaults: { layout: 'datatable' },
    },
    add: {
      subRecords: {
        field: 'subtasks',
        hideable: true,
        completed: 'completed',
        create: {
          fields: [{ id: 'status' }, { id: 'priority' }, { id: 'assignees' }],
        },
      },
    },
  },
)
