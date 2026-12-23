import { createFileRoute } from '@tanstack/react-router'
import { taskCatalogsQuery, tasksQuery } from '../../api/tasks.ts'
import { PageTasks } from '../../pages/page-tasks/page-tasks.tsx'
import { initialTasksState } from '../../pages/page-tasks/use-tasks.ts'

export const Route = createFileRoute('/_app/tasks')({
  component: PageTasks,
  loader: ({ context: { queryClient } }) => {
    void queryClient.prefetchQuery(tasksQuery(initialTasksState))
    void queryClient.prefetchQuery(taskCatalogsQuery)
  },
  staticData: { body: 'fill', title: 'Tarefas' },
})
