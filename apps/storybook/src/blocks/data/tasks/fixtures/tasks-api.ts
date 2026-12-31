import type { TasksTask } from '@tc96/blocks/data/tasks/tasks-2'
import type {
  CollectionResource,
  CollectionScreenAction,
} from '../../shared/collection-resource.ts'
import { tasks, tasksKinds } from './tasks.ts'
import { tasks1Definition } from '@tc96/blocks/data/tasks/tasks-1'
import { withTexts } from '@tc96/core/texts'
import { tasks1Texts, tasks2Texts } from '@tc96/locales/pt-BR/blocks/data/tasks'
import { tasks2Definition } from '@tc96/blocks/data/tasks/tasks-2'

const subtaskOf = (
  parent: TasksTask,
  { title = '', values = {} }: CollectionScreenAction,
): TasksTask => {
  const {
    completed,
    subtasks: _,
    ...fields
  } = values as Partial<TasksTask> & {
    readonly completed?: boolean
  }
  return {
    ...parent,
    ...fields,
    id: `${parent.id}-${(parent.subtasks?.length ?? 0) + 1}`,
    status: completed ? 'done' : (fields.status ?? parent.status),
    subtasks: undefined,
    title,
    updatedAt: new Date().toISOString(),
  }
}

const mapTasks = (
  records: readonly TasksTask[],
  ids: readonly string[],
  patch: (task: TasksTask) => TasksTask,
): TasksTask[] =>
  records.map((task) => {
    const next = ids.includes(task.id) ? patch(task) : task
    return next.subtasks
      ? { ...next, subtasks: mapTasks(next.subtasks, ids, patch) }
      : next
  })

const tasksResource = {
  fields: {
    assignee: 'assigneeIds',
    assignees: 'assigneeIds',
    due: 'dueAt',
    updated: 'updatedAt',
  },
  groups: { kind: tasksKinds.map(({ id }) => id) },
  records: tasks,
  reduce: (records, action) => {
    if (action.type === 'createSubRecord')
      return mapTasks(records, [action.parentId ?? ''], (parent) => ({
        ...parent,
        subtasks: [...(parent.subtasks ?? []), subtaskOf(parent, action)],
      }))
    if (action.action === 'complete')
      return mapTasks(records, action.ids ?? [], (task) => ({
        ...task,
        status: 'done',
      }))
    return undefined
  },
} satisfies Omit<CollectionResource<TasksTask>, 'definition' | 'path'>

export const tasks1Resource: CollectionResource<TasksTask> = {
  ...tasksResource,
  definition: withTexts(tasks1Definition, tasks1Texts),
  path: '/api/tasks-1',
}

export const tasks2Resource: CollectionResource<TasksTask> = {
  ...tasksResource,
  definition: withTexts(tasks2Definition, tasks2Texts),
  path: '/api/tasks-2',
}
