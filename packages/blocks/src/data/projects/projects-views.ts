import { projectsQueueDefinition } from './projects-queue-definition'
import { projectsTasksDefinition } from './projects-tasks-definition'

export const projectsViews = {
  queue: projectsQueueDefinition,
  tasks: projectsTasksDefinition,
} as const
