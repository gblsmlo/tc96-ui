import type {
  TasksCreateOption,
  TasksPriority,
  TasksPriorityChoice,
  TasksSort,
  TasksStatus,
} from './types'

export const tasksStatuses = [
  'todo',
  'in-progress',
  'done',
  'canceled',
] as const satisfies readonly TasksStatus[]

export const tasksPriorities = [
  'urgent',
  'high',
  'medium',
  'low',
] as const satisfies readonly TasksPriority[]

export const tasksPriorityChoices = [
  ...tasksPriorities,
  'none',
] as const satisfies readonly TasksPriorityChoice[]

export const tasksSorts = [
  'due',
  'updated',
  'priority',
  'title',
  'kind',
] as const satisfies readonly TasksSort[]

export const tasksCreateOptions = [
  'task',
  'checklist',
  'from-template',
] as const satisfies readonly TasksCreateOption[]
