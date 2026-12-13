import type { PropertyTone } from '@tc96/primitives/property-meta'
import type { DataCollectionPerson } from '../shared/collection/types'
import type { DataPriority } from '../shared/properties/data-priority'

export type TasksStatus = 'canceled' | 'done' | 'in-progress' | 'todo'

export type TasksPriority = DataPriority

/** A priority, or `none` for the tasks without one: the Prioridade filter and selection action offer it. */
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
  id: string
  overdue?: boolean
  priority: TasksPriority | null
  kindId: string | null
  status: TasksStatus
  tagIds: string[]
  title: string
  updatedAt: string
}

export interface TasksPartsOptions {
  /** ISO instant Atualizada measures today against; without it, the time of the render. */
  readonly now?: string
  /** The tag catalog: the tags a task shows and the Tags picker offers. */
  readonly tags: readonly TasksTag[]
}
