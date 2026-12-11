import { projectsQueueView } from './projects-queue-view'
import { projectsTasksView } from './projects-tasks-view'

export const projectsViews = {
  queue: projectsQueueView,
  tasks: projectsTasksView,
} as const
