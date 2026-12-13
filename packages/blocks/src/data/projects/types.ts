export type ProjectsPriority = 'high' | 'low' | 'medium' | 'urgent'

/** A priority, or `none` for the tasks without one: the Prioridade grouping and selection action offer it. */
export type ProjectsPriorityChoice = ProjectsPriority | 'none'

export interface ProjectsPerson {
  id: string
  imageUrl?: string
  label: string
}

export interface ProjectsOption {
  id: string
  label: string
}

export type ProjectsQueueView = 'active' | 'all' | 'backlog'

export type ProjectsQueueStatus =
  | 'backlog'
  | 'done'
  | 'in-progress'
  | 'in-review'
  | 'todo'

export type ProjectsQueueSort =
  | 'assignee'
  | 'priority'
  | 'project'
  | 'status'
  | 'task'

/** A task of the queue, with its sub-tasks under `subtasks`. */
export interface ProjectsQueueTask {
  assignee: ProjectsPerson
  id: string
  priority: ProjectsPriority
  project: string
  status: ProjectsQueueStatus
  subtasks?: ProjectsQueueTask[]
  title: string
}

export type ProjectsQueueViewCounts = Readonly<
  Record<ProjectsQueueView, number>
>

export interface ProjectsQueuePartsOptions {
  /** The search text the search field shows; without it the toolbar has no search field. */
  readonly search?: string
  /** The selected tab; without it the Todas, Ativas and Backlog tabs are not drawn. */
  readonly view?: ProjectsQueueView
  /** The count badge of each tab; without it the tabs show only their names. */
  readonly viewCounts?: ProjectsQueueViewCounts
}

export type ProjectsTasksStatus = 'canceled' | 'done' | 'in-progress' | 'todo'

export type ProjectsTasksSort = 'due' | 'newest' | 'priority'

export type ProjectsTasksArchived = 'include' | 'only'

/** A task of the team's collection, as the consumer stores it. */
export interface ProjectsTask {
  archived?: boolean
  assigneeId: string | null
  description?: string
  dueAt: string | null
  id: string
  overdue?: boolean
  priority: ProjectsPriority | null
  startAt: string | null
  status: ProjectsTasksStatus
  subtasks?: ProjectsTask[]
  tagIds: string[]
  title: string
  type: string
}

/** A task as `projectsTasksDefinition` lists it: the Prioridade and Responsável groupings read `priorityGroup` and `assigneeGroup`, which hold `none` for a task without one. `projectsTasksRowOf` builds it. */
export interface ProjectsTasksRow extends Omit<ProjectsTask, 'subtasks'> {
  readonly assigneeGroup: string
  readonly priorityGroup: ProjectsPriorityChoice
  readonly subtasks?: ProjectsTasksRow[]
}

export interface ProjectsTasksPartsOptions {
  /** The confirmed search text; without it the toolbar has no search field. */
  readonly search?: string
}
