import type { ArgTypes } from '@storybook/react-vite'
import { tasksListModes } from '@tc96/ui/blocks/data/tasks/tasks-1'
import {
  type TasksStoryControls,
  tasksControlArgs,
  tasksControlArgTypes,
} from '../tasks-story.ts'

export interface Tasks1Controls extends TasksStoryControls {
  bulkActions: boolean
  create: string
  headerActions: boolean
  paginated: boolean
  title: string
}

export const tasks1ControlArgs: Tasks1Controls = {
  ...tasksControlArgs('list', tasksListModes),
  bulkActions: true,
  create: 'Nova tarefa',
  groupBy: 'none',
  headerActions: true,
  paginated: true,
  title: 'Tarefas',
}

export const tasks1ControlArgTypes: Partial<ArgTypes<Tasks1Controls>> = {
  ...tasksControlArgTypes(tasksListModes),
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
