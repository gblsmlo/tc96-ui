import { describe, expect, it } from 'bun:test'
import { projectsTasksRowOf } from './options'

describe('projectsTasksRowOf', () => {
  it('gives a task without a priority or an assignee the none group, sub-tasks included', () => {
    const row = projectsTasksRowOf({
      assigneeId: null,
      dueAt: null,
      id: 't1',
      priority: null,
      startAt: null,
      status: 'todo',
      subtasks: [
        {
          assigneeId: 'ana',
          dueAt: null,
          id: 't1-1',
          priority: 'high',
          startAt: null,
          status: 'todo',
          tagIds: [],
          title: 'Sub',
          type: 'other',
        },
      ],
      tagIds: [],
      title: 'Task',
      type: 'other',
    })
    expect(row.priorityGroup).toBe('none')
    expect(row.assigneeGroup).toBe('none')
    expect(row.subtasks?.[0]?.priorityGroup).toBe('high')
    expect(row.subtasks?.[0]?.assigneeGroup).toBe('ana')
  })
})
