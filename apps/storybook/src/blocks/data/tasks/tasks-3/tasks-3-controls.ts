import type { ArgTypes } from '@storybook/react-vite'
import { tasksModes } from '@tc96/ui/blocks/data/tasks/tasks-3'
import {
  type TasksStoryControls,
  tasksControlArgs,
  tasksControlArgTypes,
} from '../tasks-story.ts'

export interface Tasks3Controls extends TasksStoryControls {
  bulkActions: boolean
  create: string
  headerActions: boolean
  paginated: boolean
  title: string
}

export const tasks3ControlArgs: Tasks3Controls = {
  ...tasksControlArgs('list', tasksModes),
  bulkActions: true,
  create: 'Nova tarefa',
  groupBy: 'none',
  headerActions: true,
  paginated: true,
  title: 'Tarefas',
}

export const tasks3ControlArgTypes: Partial<ArgTypes<Tasks3Controls>> = {
  ...tasksControlArgTypes(tasksModes),
  bulkActions: {
    control: 'boolean',
    description:
      'Passes `selectedIds`, `onSelectedIdsChange` and the bulk callbacks; off, the list has no checkboxes and no action bar.',
  },
  create: {
    control: 'text',
    description: 'Text of `labels.create`, the primary toolbar action.',
  },
  headerActions: {
    control: 'boolean',
    description: 'Passes `onCreate`; on, Nova tarefa sits after Visualização.',
  },
  paginated: {
    control: 'boolean',
    description:
      'Passes `page`, `pageCount`, `pageSize` and `total`; off, the footer is not rendered.',
  },
  title: {
    control: 'text',
    description:
      'Text of `labels.title`: the heading, the name of the section and of the list.',
  },
}
