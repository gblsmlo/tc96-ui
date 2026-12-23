import {
  type TasksTask,
  tasksPriorities,
} from '@tc96/blocks/data/tasks/tasks-1'
import { http, HttpResponse } from 'msw/http'
import type { NewTask, TaskChange } from '../../api/tasks.ts'
import { listPage } from '../list-page.ts'
import { kinds, people, tags } from '../records/tasks.ts'
import { store } from '../store.ts'

const rankOf = ({ priority }: TasksTask) =>
  priority === null ? tasksPriorities.length : tasksPriorities.indexOf(priority)

const byText =
  (textOf: (task: TasksTask) => string | null) =>
  (a: TasksTask, b: TasksTask) =>
    (textOf(a) ?? '~').localeCompare(textOf(b) ?? '~', 'pt-BR')

const rules = {
  filters: {
    assignee: (task: TasksTask) => task.assigneeIds,
    kind: (task: TasksTask) => [task.kindId ?? 'none'],
    priority: (task: TasksTask) => [task.priority ?? 'none'],
    status: (task: TasksTask) => [task.status],
  },
  groups: {
    kind: (task: TasksTask) => task.kindId ?? '~',
    priority: (task: TasksTask) => String(rankOf(task)),
    status: (task: TasksTask) => task.status,
  },
  sorts: {
    due: byText((task) => task.dueAt),
    kind: byText((task) => task.kindId),
    priority: (a: TasksTask, b: TasksTask) => rankOf(a) - rankOf(b),
    title: byText((task) => task.title),
    updated: byText((task) => task.updatedAt),
  },
}

export const taskHandlers = [
  http.get('/api/tasks', ({ request }) =>
    HttpResponse.json(listPage(store.tasks, request, rules)),
  ),
  http.get('/api/tasks/catalogs', () =>
    HttpResponse.json({ kinds, people, tags }),
  ),
  http.post('/api/tasks', async ({ request }) => {
    const task: TasksTask = {
      ...((await request.json()) as NewTask),
      creatorId: null,
      id: crypto.randomUUID(),
      updatedAt: new Date().toISOString(),
    }
    store.tasks.unshift(task)
    return HttpResponse.json(task, { status: 201 })
  }),
  http.patch('/api/tasks', async ({ request }) => {
    const { ids, values } = (await request.json()) as TaskChange
    const updatedAt = new Date().toISOString()
    store.tasks = store.tasks.map((task) =>
      ids.includes(task.id) ? { ...task, ...values, updatedAt } : task,
    )
    return HttpResponse.json(store.tasks.filter(({ id }) => ids.includes(id)))
  }),
  http.delete('/api/tasks', async ({ request }) => {
    const { ids } = (await request.json()) as { ids: string[] }
    store.tasks = store.tasks.filter(({ id }) => !ids.includes(id))
    return HttpResponse.json({ ids })
  }),
]
