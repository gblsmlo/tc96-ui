import { initialTasks } from '../collection/fixtures/tasks'

export const tasksWithoutInProgress = initialTasks.filter(
  (task) => task.status !== 'in-progress',
)
