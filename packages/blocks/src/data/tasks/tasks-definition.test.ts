import { describe, expect, it } from 'bun:test'
import { readFileSync } from 'node:fs'
import {
  priorityLabels,
  propertyLabels,
  statusLabels,
} from '@tc96/primitives/lib/vocabulary'
import {
  initialCollectionState,
  nextCollectionState,
} from '@tc96/patterns/collection/core'
import { dataPriorities } from '../shared/properties/data-priority'
import { tasksPriorities, tasksStatuses } from './options'
import { tasksDefinition } from './tasks-definition'

describe('tasksDefinition', () => {
  it('stays React-free across its module graph', () => {
    for (const file of [
      './tasks-definition.ts',
      './options.ts',
      './types.ts',
    ]) {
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
    expect(widen(tasksDefinition.labels.options.status)).toEqual(statuses)
    expect(widen(tasksDefinition.labels.options.priority)).toEqual(
      priorityLabels,
    )
    const { actions, columns, filters, groupings, sorts } =
      tasksDefinition.labels
    expect<string[]>([
      columns.priority,
      columns.tags,
      sorts.priority,
      filters.status,
      filters.priority,
      groupings.status,
      groupings.priority,
      actions.status,
      actions.priority,
    ]).toEqual([
      propertyLabels.priority,
      propertyLabels.tags,
      propertyLabels.priority,
      propertyLabels.status,
      propertyLabels.priority,
      propertyLabels.status,
      propertyLabels.priority,
      propertyLabels.status,
      propertyLabels.priority,
    ])
  })

  it('groups the Kanban by status when entered without a grouping', () => {
    const start = initialCollectionState(tasksDefinition)
    expect(start.layout).toBe('list')
    expect(start.groupBy).toBeNull()
    const next = nextCollectionState(tasksDefinition, start, {
      layout: 'kanban',
      type: 'layout',
    })
    expect(next.groupBy).toBe('status')
  })
})
