import type { TasksTask } from '@tc96/blocks/data/tasks/tasks-1'
import type {
  TaskProposal,
  UnassignedTask,
} from '@tc96/blocks/data/tasks/tasks-3'
import type {
  CollectionResource,
  CollectionScreenAction,
} from '../../shared/collection-resource.ts'
import { tasks1DefinitionPtBr } from './tasks-1-definition-texts.ts'
import { tasks2DefinitionPtBr } from './tasks-2-definition-texts.ts'
import { tasks3DefinitionPtBr } from './tasks-3-definition-texts.ts'
import { unassignedTasks } from './tasks-3.ts'
import { kinds, savedViews, tasks } from './tasks.ts'
import { tasks2, tasks2Kinds } from './tasks2.ts'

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
} satisfies Partial<CollectionResource<TasksTask>>

export const tasks1Resource: CollectionResource<TasksTask> = {
  ...tasksResource,
  definition: tasks1DefinitionPtBr,
  groups: { kind: kinds.map(({ id }) => id) },
  path: '/api/tasks-1',
  records: tasks,
  views: savedViews,
}

export const tasks2Resource: CollectionResource<TasksTask> = {
  ...tasksResource,
  definition: tasks2DefinitionPtBr,
  groups: { kind: tasks2Kinds.map(({ id }) => id) },
  path: '/api/tasks-2',
  records: tasks2,
}

const weekLater = (day: string) => {
  const date = new Date(`${day}T00:00:00Z`)
  date.setUTCDate(date.getUTCDate() + 7)
  return date.toISOString().slice(0, 10)
}

export const unassignedResource: CollectionResource<UnassignedTask> = {
  definition: tasks3DefinitionPtBr,
  events: ['propose', 'withdraw'],
  fields: { due: 'dueOn', task: 'title' },
  path: '/api/tasks/unassigned',
  records: unassignedTasks,
  reduce: (records, { action, event, ids, payload }) => {
    if (action === 'postpone')
      return records.map((task) =>
        ids?.includes(task.id) && task.dueOn
          ? { ...task, dueOn: weekLater(task.dueOn) }
          : task,
      )
    if (event !== 'propose' && event !== 'withdraw') return undefined
    const { personId, taskId } = payload as TaskProposal
    return records.map((task) =>
      task.id === taskId
        ? { ...task, proposedTo: event === 'propose' ? personId : null }
        : task,
    )
  },
}
