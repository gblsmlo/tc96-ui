import { ProjectsQueue } from './projects-queue'
import { ProjectsTasks } from './projects-tasks'
import type { ProjectsProps } from './types'

/**
 * The one collection block of the projects domain. `context` picks what it
 * lists: `queue`, the task queue with sub-tasks on the collection Data Table,
 * with Todas, Ativas and Backlog tabs, or `tasks`, the team's task collection
 * as a Tabela or a Kanban, with sub-tasks, saved views, selection and
 * pagination. Controlled: it never filters, sorts or pages its tasks.
 */
export function Projects(props: Readonly<ProjectsProps>) {
  switch (props.context) {
    case 'queue':
      return <ProjectsQueue key="queue" {...props} />
    case 'tasks':
      return <ProjectsTasks key="tasks" {...props} />
  }
}
