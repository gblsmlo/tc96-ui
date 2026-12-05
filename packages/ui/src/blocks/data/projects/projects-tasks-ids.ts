export type ProjectsTasksMode = 'kanban' | 'table'

export type ProjectsTasksGroupBy = 'assignee' | 'priority' | 'status'

export type ProjectsTasksKanbanGroupBy = Extract<
  ProjectsTasksGroupBy,
  'priority' | 'status'
>

export type ProjectsTasksFilterId = 'archived' | 'assignee' | 'status' | 'tags'
