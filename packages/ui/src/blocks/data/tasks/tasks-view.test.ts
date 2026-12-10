import { describe, expect, it } from 'bun:test'
import { readFileSync } from 'node:fs'
import { priorityLabels, statusLabels } from '@tc96/ui/lib/vocabulary'
import {
  initialCollectionViewState,
  nextCollectionViewState,
} from '@tc96/ui/patterns/collection-view/core'
import { dataPriorities } from '../shared/properties/data-priority'
import { tasksPriorities, tasksStatuses } from './options'
import { tasksView } from './tasks-view'

describe('tasksView', () => {
  it('stays React-free across its module graph', () => {
    for (const file of ['./tasks-view.ts', './options.ts', './types.ts']) {
      const source = readFileSync(new URL(file, import.meta.url), 'utf8')
      expect(source).not.toMatch(
        /from ['"](react|@phosphor-icons\/react|@tc96\/ui\/lib\/vocabulary)['"]/,
      )
    }
  })

  it('repeats the vocabulary status and priority labels it cannot import', () => {
    const widen = (value: object): unknown => value
    expect(widen(tasksPriorities)).toEqual(dataPriorities)
    const statuses = Object.fromEntries(
      tasksStatuses.map((status) => [status, statusLabels[status]]),
    )
    expect(widen(tasksView.labels.options.status)).toEqual(statuses)
    expect(widen(tasksView.texts.statuses)).toEqual(statuses)
    expect(widen(tasksView.labels.options.priority)).toEqual(priorityLabels)
    expect(widen(tasksView.texts.priorities)).toEqual(priorityLabels)
  })

  it('groups the Kanban by status when entered without a grouping', () => {
    const start = initialCollectionViewState(tasksView)
    expect(start.layout).toBe('list')
    expect(start.groupBy).toBeNull()
    const next = nextCollectionViewState(tasksView, start, {
      layout: 'kanban',
      type: 'layout',
    })
    expect(next.groupBy).toBe('status')
  })
})
