import type { TextTree } from '@tc96/core/texts'
import { vocabulary } from '../../vocabulary'

export const recordPropertiesProjects1Texts = {
  properties: {
    status: {
      label: vocabulary.property.status,
      options: {
        backlog: {
          label: vocabulary.status.backlog,
        },
        todo: {
          label: vocabulary.status.todo,
        },
        'in-progress': {
          label: vocabulary.status['in-progress'],
        },
        'in-review': {
          label: vocabulary.status['in-review'],
        },
        done: {
          label: vocabulary.status.done,
        },
      },
    },
    priority: {
      label: vocabulary.property.priority,
      options: {
        urgent: {
          label: vocabulary.priority.urgent,
        },
        high: {
          label: vocabulary.priority.high,
        },
        medium: {
          label: vocabulary.priority.medium,
        },
        low: {
          label: vocabulary.priority.low,
        },
      },
    },
    owner: {
      label: vocabulary.property.owner,
    },
    members: {
      label: 'Membros',
    },
    dueDate: {
      label: vocabulary.property.dueDate,
    },
    tags: {
      label: vocabulary.property.tags,
    },
  },
} satisfies TextTree
