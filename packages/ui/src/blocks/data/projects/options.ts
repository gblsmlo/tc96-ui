import type {
  ProjectsPriority,
  ProjectsPriorityChoice,
  ProjectsQueueSort,
  ProjectsQueueStatus,
  ProjectsQueueView,
  ProjectsTask,
  ProjectsTasksArchived,
  ProjectsTasksRow,
  ProjectsTasksSort,
  ProjectsTasksStatus,
} from './types'

export const projectsPriorities = [
  'urgent',
  'high',
  'medium',
  'low',
] as const satisfies readonly ProjectsPriority[]

export const projectsPriorityChoices = [
  ...projectsPriorities,
  'none',
] as const satisfies readonly ProjectsPriorityChoice[]

export const projectsQueueViews = [
  'all',
  'active',
  'backlog',
] as const satisfies readonly ProjectsQueueView[]

export const projectsQueueStatuses = [
  'backlog',
  'todo',
  'in-progress',
  'in-review',
  'done',
] as const satisfies readonly ProjectsQueueStatus[]

export const projectsQueueSorts = [
  'task',
  'status',
  'assignee',
  'priority',
  'project',
] as const satisfies readonly ProjectsQueueSort[]

export const projectsTasksStatuses = [
  'todo',
  'in-progress',
  'done',
  'canceled',
] as const satisfies readonly ProjectsTasksStatus[]

export const projectsTasksSorts = [
  'newest',
  'due',
  'priority',
] as const satisfies readonly ProjectsTasksSort[]

export const projectsTasksArchivedChoices = [
  'include',
  'only',
] as const satisfies readonly ProjectsTasksArchived[]

export const projectsNoChoice = 'none'

export function projectsTasksRowOf(task: ProjectsTask): ProjectsTasksRow {
  const { subtasks, ...fields } = task
  return {
    ...fields,
    assigneeGroup: task.assigneeId ?? projectsNoChoice,
    priorityGroup: task.priority ?? projectsNoChoice,
    ...(subtasks ? { subtasks: subtasks.map(projectsTasksRowOf) } : {}),
  }
}
