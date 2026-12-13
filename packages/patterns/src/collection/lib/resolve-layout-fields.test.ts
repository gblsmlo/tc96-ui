import { describe, expect, test } from 'bun:test'

import type { CollectionDefinition, CollectionType } from '../types/definition'
import {
  resolveKanbanFields,
  resolveListFields,
  visibleListFields,
} from './resolve-layout-fields'

const base = {
  key: 'tasks',
  record: { type: {} as CollectionType<unknown>, key: 'id', label: 'title' },
  layouts: { list: true },
  columns: [
    { id: 'title' },
    { id: 'kind', size: 190 },
    { id: 'priority', size: 150 },
    { id: 'due' },
  ],
  labels: {
    columns: {
      title: 'Tarefa',
      kind: 'Projeto',
      priority: 'Prioridade',
      due: 'Prazo',
    },
  },
} as const satisfies CollectionDefinition

describe('resolveListFields', () => {
  test('list: true takes every column after the title, in column order', () => {
    const resolved = resolveListFields(base)
    expect(resolved.declared).toBe(false)
    expect(resolved.title).toEqual({ id: 'title', label: 'Tarefa' })
    expect(resolved.fields.map(({ id }) => id)).toEqual([
      'kind',
      'priority',
      'due',
    ])
    expect(resolved.fields[0]).toEqual({
      id: 'kind',
      label: 'Projeto',
      size: 190,
      width: undefined,
    })
  })

  test('declared fields keep their order and width', () => {
    const resolved = resolveListFields({
      ...base,
      layouts: {
        list: {
          fields: [
            { id: 'priority', width: 'w-28' },
            { id: 'due', width: 'w-32' },
            { id: 'kind' },
          ],
        },
      },
    })
    expect(resolved.declared).toBe(true)
    expect(resolved.fields).toEqual([
      { id: 'priority', label: 'Prioridade', size: 150, width: 'w-28' },
      { id: 'due', label: 'Prazo', size: undefined, width: 'w-32' },
      { id: 'kind', label: 'Projeto', size: 190, width: undefined },
    ])
  })
})

describe('visibleListFields', () => {
  const { fields } = resolveListFields(base)

  test('drops a field missing from visibleColumns', () => {
    expect(
      visibleListFields(fields, ['title', 'kind', 'due'], null).map(
        ({ id }) => id,
      ),
    ).toEqual(['kind', 'due'])
  })

  test('drops the field the records are grouped by', () => {
    expect(
      visibleListFields(fields, ['kind', 'priority', 'due'], 'priority').map(
        ({ id }) => id,
      ),
    ).toEqual(['kind', 'due'])
  })
})

describe('resolveKanbanFields', () => {
  test('without fields takes every column after the title, not interactive', () => {
    expect(
      resolveKanbanFields({
        ...base,
        layouts: { kanban: { groupBy: 'status' } },
      }).map(({ id, interactive }) => [id, interactive]),
    ).toEqual([
      ['kind', false],
      ['priority', false],
      ['due', false],
    ])
  })

  test('declared fields keep their order, label and interactive flag', () => {
    expect(
      resolveKanbanFields({
        ...base,
        layouts: {
          kanban: {
            groupBy: 'status',
            fields: [{ id: 'due', interactive: true }, { id: 'kind' }],
          },
        },
      }),
    ).toEqual([
      { id: 'due', interactive: true, label: 'Prazo' },
      { id: 'kind', interactive: false, label: 'Projeto' },
    ])
  })
})
