import { keepPreviousData, queryOptions } from '@tanstack/react-query'
import type {
  TasksOption,
  TasksPerson,
  TasksTag,
  TasksTask,
} from '@tc96/blocks/data/tasks/tasks-1'
import { request, send } from './http.ts'
import { type ListPage, listParams, type ListState } from './list.ts'

export interface TaskCatalogs {
  kinds: TasksOption[]
  people: TasksPerson[]
  tags: TasksTag[]
}

export type NewTask = Omit<TasksTask, 'creatorId' | 'id' | 'updatedAt'>

export interface TaskChange {
  ids: readonly string[]
  values: Partial<NewTask>
}

export const tasksKey = ['tasks'] as const

export const tasksQuery = (state: ListState) => {
  const params = listParams(state).toString()
  return queryOptions({
    placeholderData: keepPreviousData,
    queryFn: () => request<ListPage<TasksTask>>(`/api/tasks?${params}`),
    queryKey: [...tasksKey, 'list', params],
  })
}

export const taskCatalogsQuery = queryOptions({
  queryFn: () => request<TaskCatalogs>('/api/tasks/catalogs'),
  queryKey: [...tasksKey, 'catalogs'],
  staleTime: Number.POSITIVE_INFINITY,
})

export const createTask = (task: NewTask) =>
  send<TasksTask>('POST', '/api/tasks', task)

export const changeTasks = (change: TaskChange) =>
  send<TasksTask[]>('PATCH', '/api/tasks', change)

export const deleteTasks = (ids: readonly string[]) =>
  send<{ ids: string[] }>('DELETE', '/api/tasks', { ids })
