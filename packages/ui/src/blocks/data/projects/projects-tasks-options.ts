import { statusAppearance } from '@tc96/ui/lib/vocabulary'
import type { DataOptionAppearance } from '../shared/properties/types'
import type {
  ProjectsTasksArchived,
  ProjectsTasksGroupBy,
  ProjectsTasksKanbanGroupBy,
  ProjectsTasksMode,
  ProjectsTasksSort,
  ProjectsTasksStatus,
} from './types'

export const projectsTasksModes: readonly ProjectsTasksMode[] = [
  'table',
  'kanban',
]

export const projectsTasksStatuses: readonly ProjectsTasksStatus[] = [
  'todo',
  'in-progress',
  'done',
  'canceled',
]

export const projectsTasksStatusAppearance: Record<
  ProjectsTasksStatus,
  DataOptionAppearance
> = statusAppearance

export const projectsTasksSorts: readonly ProjectsTasksSort[] = [
  'newest',
  'due',
  'priority',
]

export const projectsTasksGroupBys: readonly ProjectsTasksGroupBy[] = [
  'status',
  'priority',
  'assignee',
]

export const projectsTasksKanbanGroupBys: readonly ProjectsTasksKanbanGroupBy[] =
  ['status', 'priority']

export const projectsTasksArchivedChoices: readonly ProjectsTasksArchived[] = [
  'include',
  'only',
]

export const projectsTasksNoGroup = 'none'
