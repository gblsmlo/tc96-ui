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
  expect(within(row).getByRole('button', { name: 'Favorite' })).toBeTruthy()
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
  expect(within(first).queryByRole('button', { name: 'Favorite' })).toBeNull()
})

test.each([
  ['Plain', 'favorite', 't1'],
  ['Marked', 'unfavorite', 't2'],
])('the star of the row %s reports %s', async (name, action, id) => {
  const onAction = draw('datatable')
  const row = (await screen.findByText(name)).closest('tr')
  if (!row) throw new Error('No row.')
  fireEvent.click(within(row).getByRole('button', { name: 'Favorite' }))
  expect(onAction.mock.calls).toEqual([[{ action, ids: [id], type: 'run' }]])
})

test('the favorites are picked in the view switcher', async () => {
  const onStateChange = mock()
  const withViews = defineCollection({
    ...definition,
    views: { all: true },
    labels: { ...definition.labels, views: { all: 'All tasks' } },
  })
  render(
    <Collection
      definition={withViews}
      locale="en"
      onStateChange={onStateChange}
      parts={defineCollectionParts(withViews, parts)}
      records={records}
    />,
  )
  fireEvent.click(await screen.findByRole('button', { name: /All tasks/ }))
  fireEvent.click(await screen.findByText('Favorites'))
  await waitFor(() => expect(onStateChange).toHaveBeenCalledTimes(1))
  expect(onStateChange.mock.calls[0]?.[1]).toEqual({
    type: 'view',
    view: 'favorite',
  })
})

test('a pinned record of the gallery is a list row with its menu and no select box, and the others are cards', async () => {
  const galleryDefinition = defineCollection({
    ...definition,
    key: 'gallery-marks',
    layouts: { gallery: true },
  })
  const onAction = mock()
  render(
    <Collection
      definition={galleryDefinition}
      locale="en"
      onAction={onAction}
      parts={defineCollectionParts(galleryDefinition, {
        cells: { name: ({ record }) => record.name },
        records: {
          gallery: ({ record }) => <section aria-label={record.name} />,
        },
      })}
      records={records}
    />,
  )

  const row = await screen.findByRole('article')
  expect(row.dataset.slot).toBe('data-list-row')
  expect(within(row).getByText('Marked')).toBeDefined()
  expect(within(row).queryByRole('checkbox')).toBeNull()
  expect(screen.queryByRole('region', { name: 'Marked' })).toBeNull()
  expect(screen.getByRole('region', { name: 'Plain' })).toBeDefined()

  fireEvent.click(within(row).getByRole('button', { name: /Actions/ }))
  fireEvent.click(await screen.findByRole('menuitem', { name: 'Unpin' }))
  expect(onAction.mock.calls.at(-1)?.[0]).toMatchObject({
    action: 'unpin',
    ids: ['t2'],
  })
})
