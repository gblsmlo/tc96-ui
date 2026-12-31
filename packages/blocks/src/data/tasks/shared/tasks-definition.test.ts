import { describe, expect, it } from 'bun:test'
import { tasksRowOf } from './options'

describe('tasksRowOf', () => {
  it('marks a task and its sub-tasks completed when their status is done', () => {
    const task = {
      assigneeIds: [],
      creatorId: null,
      dueAt: null,
      id: 't1',
      kindId: null,
      priority: null,
      status: 'in-progress',
      subtasks: [
        {
          assigneeIds: [],
          creatorId: null,
          dueAt: null,
          id: 't1-1',
          kindId: null,
          priority: null,
          status: 'done',
          tagIds: [],
          title: 'Revisar',
          updatedAt: '2026-12-13T12:00:00.000Z',
        },
      ],
      tagIds: [],
      title: 'Lançar',
      updatedAt: '2026-12-13T12:00:00.000Z',
    } as const
    const row = tasksRowOf({ ...task, subtasks: [...task.subtasks] } as never)
    expect(row.completed).toBe(false)
    expect(row.subtasks?.map((sub) => sub.completed)).toEqual([true])
  })
})
