import type { PropertyTone } from '@tc96/primitives/property-meta'
import type { DataCollectionPerson } from '../../shared/collection/types'
import type { DataPriority } from '../../shared/properties/data-priority'

export type TasksStatus = 'canceled' | 'done' | 'in-progress' | 'todo'

export type TasksPriority = DataPriority

/** A priority, or `none` for the tasks without one: the Priority filter and selection action offer it. */
export type TasksPriorityChoice = TasksPriority | 'none'

export type TasksSort = 'due' | 'kind' | 'priority' | 'title' | 'updated'

export type TasksCreateOption = 'checklist' | 'from-template' | 'task'

export type TasksPerson = DataCollectionPerson

export interface TasksOption {
  id: string
  label: string
}

export interface TasksTag extends TasksOption {
  tone: PropertyTone
}

export interface TasksTask {
  assigneeIds: string[]
  creatorId: string | null
  dueAt: string | null
  /** A favorite of the person: a star after the title and the Favorites filter. */
  favorite?: boolean
  id: string
  overdue?: boolean
  /** Keeps the task at the top of the table and of its Kanban column. */
  pinned?: boolean
  priority: TasksPriority | null
  kindId: string | null
  status: TasksStatus
  /** Drawn under the task in the table and the list, and counted on the Kanban card. */
  subtasks?: TasksTask[]
  tagIds: string[]
  title: string
  updatedAt: string
}

/** A task as `tasksDefinition` lists it: `completed` mirrors the Completed status, so the sub-task count and checklist read it. `tasksRowOf` builds it. */
export interface TasksRow extends TasksTask {
  readonly completed: boolean
  subtasks?: TasksRow[]
}

export interface TasksPartsOptions {
  /** Draws a toggle before each title of the table and the list that marks the task Completed, or To do again when it is done. */
  readonly completable?: boolean
  /** ISO instant Atualizada measures today against; without it, the time of the render. */
  readonly now?: string
  /** The tag catalog: the tags a task shows and the Tags picker offers. */
  readonly tags: readonly TasksTag[]
}
