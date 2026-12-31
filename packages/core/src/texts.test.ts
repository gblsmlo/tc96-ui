import { expect, test } from 'bun:test'
import { withTexts } from './texts'

const schema = {
  id: 'tasks',
  labels: { title: 'Tasks', count: (n: number) => `${n} tasks` },
  fields: [
    {
      id: 'status',
      label: 'Status',
      options: [{ value: 'todo', label: 'To do' }],
    },
    { id: 'owner', label: 'Owner', sortable: true },
  ],
  sizes: [10, 20],
}

test('puts each text by key, and by the id or value inside a list', () => {
  const result = withTexts(schema, {
    labels: { title: 'Tarefas' },
    fields: {
      owner: { label: 'Responsável' },
      status: { options: { todo: { label: 'A fazer' } } },
    },
  })
  expect(result.labels.title).toBe('Tarefas')
  expect(result.labels.count(2)).toBe('2 tasks')
  expect(result.fields[0]?.options?.[0]?.label).toBe('A fazer')
  expect(result.fields[1]).toEqual({
    id: 'owner',
    label: 'Responsável',
    sortable: true,
  })
  expect(result.sizes).toBe(schema.sizes)
})

test('leaves the source as it was', () => {
  withTexts(schema, { labels: { title: 'Tarefas' } })
  expect(schema.labels.title).toBe('Tasks')
})

test('takes a text the source does not have', () => {
  const plain: { label?: string } = {}
  expect(withTexts(plain, { label: 'Título' })).toEqual({ label: 'Título' })
})

test('takes a plural where the source has a single text', () => {
  const caption: { label: string | { one: string; other: string } } = {
    label: 'overdue',
  }
  const label = { one: 'atrasado', other: 'atrasados' }
  expect(withTexts(caption, { label }).label).toEqual(label)
})
