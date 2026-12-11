import { describe, expect, it } from 'bun:test'
import { readFileSync } from 'node:fs'
import {
  priorityLabels,
  propertyLabels,
  statusLabels,
} from '@tc96/ui/lib/vocabulary'
import {
  initialCollectionViewState,
  nextCollectionViewState,
} from '@tc96/ui/patterns/collection-view/core'
import { dataPriorities } from '../shared/properties/data-priority'
import {
  projectsPriorities,
  projectsQueueStatuses,
  projectsTasksRowOf,
  projectsTasksStatuses,
} from './options'
import { projectsQueueView } from './projects-queue-view'
import { projectsTasksView } from './projects-tasks-view'

const widen = (value: object): unknown => value

const labelsOf = (ids: readonly string[], labels: Record<string, string>) =>
  Object.fromEntries(ids.map((id) => [id, labels[id]]))

describe('projects views', () => {
  it('stay React-free across their module graph', () => {
    for (const file of [
      './projects-queue-view.ts',
      './projects-tasks-view.ts',
      './projects-views.ts',
      './options.ts',
      './types.ts',
    ]) {
      const source = readFileSync(new URL(file, import.meta.url), 'utf8')
      expect(source).not.toMatch(
        /from ['"](react|@phosphor-icons\/react|@tc96\/ui\/lib\/vocabulary)['"]/,
      )
    }
  })

  it('repeat the vocabulary labels they cannot import', () => {
    expect(widen(projectsPriorities)).toEqual(dataPriorities)
    expect(widen(projectsQueueView.texts.statuses)).toEqual(
      labelsOf(projectsQueueStatuses, statusLabels),
    )
    expect(widen(projectsTasksView.labels.options.status)).toEqual(
      labelsOf(projectsTasksStatuses, statusLabels),
    )
    expect(widen(projectsTasksView.texts.priorities)).toEqual(priorityLabels)
    expect(widen(projectsQueueView.labels.options.priority)).toEqual(
      labelsOf(projectsPriorities, priorityLabels),
    )
    for (const view of [projectsQueueView, projectsTasksView]) {
      const columns: Record<string, string> = view.labels.columns
      expect(columns.assignee).toBe(propertyLabels.owner)
      expect(columns.priority).toBe(propertyLabels.priority)
      expect(columns.status).toBe(propertyLabels.status)
    }
  })

  it('shows the queue sub-tasks until the switch turns them off', () => {
    const start = initialCollectionViewState(projectsQueueView)
    expect(start.showSubRecords).toBe(true)
    const next = nextCollectionViewState(projectsQueueView, start, {
      showSubRecords: false,
      type: 'showSubRecords',
    })
    expect(next.showSubRecords).toBe(false)
  })

  it('groups the Kanban by status when entered without a grouping', () => {
    const start = initialCollectionViewState(projectsTasksView)
    const next = nextCollectionViewState(projectsTasksView, start, {
      layout: 'kanban',
      type: 'layout',
    })
    expect(next.groupBy).toBe('status')
  })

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
