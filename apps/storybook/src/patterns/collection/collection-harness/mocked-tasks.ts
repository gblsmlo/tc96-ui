import { useCallback } from 'react'
import { useMockedRecords } from '../../../mocks/mocked-records.ts'
import type { UpdateTask } from '../fixtures/task-fields'
import type { Task } from '../fixtures/tasks'

export const tasksPath = '/patterns/tasks'

export interface TaskSource {
  tasks: Task[]
  updateTask: UpdateTask
}

const none: readonly Task[] = []

export function useMockedTasks() {
  const { loading, records, update } = useMockedRecords(tasksPath, {
    pending: none,
  })
  const updateTask = useCallback<UpdateTask>(
    (id, change) =>
      update((current) =>
        current.map((task) => (task.id === id ? { ...task, ...change } : task)),
      ),
    [update],
  )

  return { loading, tasks: [...records], updateTask }
}
