import { afterEach, expect, mock, test } from 'bun:test'

await import('../../test/dom')

const { cleanup, fireEvent, render, screen, waitFor, within } =
  await import('@testing-library/react')
const { Collection, collectionType, defineCollection, defineCollectionParts } =
  await import('../../index')

afterEach(cleanup)

interface Task {
  readonly id: string
  readonly name: string
  readonly pinned: boolean
  readonly starred: boolean
  readonly region: 'north'
}

const records: readonly Task[] = [
  { id: 't1', name: 'Plain', pinned: false, starred: false, region: 'north' },
  { id: 't2', name: 'Marked', pinned: true, starred: true, region: 'north' },
]

const definition = defineCollection({
  key: 'marks',
  record: {
    type: collectionType<Task>(),
    key: 'id',
    label: 'name',
    favorite: { field: 'starred' },
    pin: { field: 'pinned' },
  },
  layouts: { datatable: true, kanban: { groupBy: 'region', fields: [] } },
  columns: [{ id: 'name' }],
  filters: { region: { options: ['north'] } },
  groupings: { region: { field: 'region', options: ['north'], movable: true } },
  selection: true,
  labels: {
    columns: { name: 'Name' },
    filters: { region: 'Region' },
    groupings: { region: 'Region' },
    options: { region: { north: 'North' } },
  },
})

const parts = defineCollectionParts(definition, {
  cells: {
    name: ({ marks, record }) => (
      <span>
        {record.name}
        {marks}
      </span>
    ),
  },
  records: {
    kanban: ({ marks, record, rowMenu }) => (
      <article aria-label={record.name}>
        {marks}
        {rowMenu}
      </article>
    ),
  },
})

const draw = (layout: 'datatable' | 'kanban') => {
  const onAction = mock()
  render(
    <Collection
      defaultState={{ layout }}
      definition={definition}
      locale="en"
      onAction={onAction}
      parts={parts}
      records={records}
    />,
  )
  return onAction
}

test('a table row shows the marks and is changed from the selection bar', async () => {
  const onAction = draw('datatable')
  const row = (await screen.findByText('Marked')).closest('tr')
  if (!row) throw new Error('No row.')
  expect(within(row).getByRole('img', { name: 'Favorite' })).toBeTruthy()
  expect(within(row).getByRole('img', { name: 'Pinned' })).toBeTruthy()
  expect(within(row).queryByRole('button', { name: /Actions/ })).toBeNull()

  fireEvent.click(within(row).getByRole('checkbox'))
  fireEvent.click(
    await screen.findByRole('button', { name: 'Remove from favorites' }),
  )
  expect(onAction).toHaveBeenCalledWith({
    action: 'unfavorite',
    ids: ['t2'],
    type: 'run',
  })
})

test('a kanban card shows only the pin and comes first in its column', async () => {
  draw('kanban')
  await waitFor(() =>
    expect(screen.getAllByRole('article').length).toBeGreaterThan(1),
  )
  const cards = screen.getAllByRole('article')
  const [first] = cards
  if (!first) throw new Error('No card.')
  expect(first.getAttribute('aria-label')).toBe('Marked')
  expect(first.closest('[data-slot="kanban-column-pinned-cards"]')).toBeTruthy()
  expect(within(first).getByRole('img', { name: 'Pinned' })).toBeTruthy()
  expect(within(first).queryByRole('img', { name: 'Favorite' })).toBeNull()
})
