import type { TextTree } from '@tc96/core/texts'
import { vocabulary } from '../../vocabulary'

export const recordPropertiesTasks1Texts = {
  properties: {
    status: {
      label: vocabulary.property.status,
      options: {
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
        canceled: {
          label: vocabulary.status.canceled,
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
    dueDate: {
      label: vocabulary.property.dueDate,
    },
  },
} satisfies TextTree
