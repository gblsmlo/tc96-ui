import type {
  ProjectsQueueTask,
  ProjectsTask,
} from '@tc96/blocks/data/projects'
import type { CollectionResource } from '../../shared/collection-resource.ts'
import { projectsQueueDefinitionPtBr } from './projects-queue-definition-texts.ts'
import { projectsTasksDefinitionPtBr } from './projects-tasks-definition-texts.ts'
import { assignees, queueTasks, savedViews, tasks } from './projects.ts'

export const queueResource: CollectionResource<ProjectsQueueTask> = {
  definition: projectsQueueDefinitionPtBr,
  fields: { assignee: ({ assignee }) => assignee.label, task: 'title' },
  path: '/api/projects/queue',
  records: queueTasks,
}

export const projectTasksResource: CollectionResource<ProjectsTask> = {
  definition: projectsTasksDefinitionPtBr,
  fields: {
    assignee: 'assigneeId',
    due: 'dueAt',
    priority: 'priority',
    tags: 'tagIds',
  },
  groups: {
    assignee: assignees.map(({ id }) => id),
    priority: ['urgent', 'high', 'medium', 'low'],
  },
  path: '/api/projects/tasks',
  records: tasks,
  reduce: (records, { action, ids }) =>
    action === 'complete'
      ? records.map((task) =>
          ids?.includes(task.id) ? { ...task, status: 'done' } : task,
        )
      : undefined,
  views: savedViews,
}
