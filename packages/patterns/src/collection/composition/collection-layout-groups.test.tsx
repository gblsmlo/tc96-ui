import { afterEach, describe, expect, test } from 'bun:test'
import type { CollectionGroup, CollectionLayout } from '../types/collection'

await import('../test/dom')

const { cleanup, render, screen, waitFor } =
  await import('@testing-library/react')
const { useDataGrid } = await import('../../data-grid/hooks/use-data-grid')
const { CollectionProvider, useCollectionPreferences } =
  await import('../store/collection-provider')
const { CollectionLayoutOutlet } = await import('./collection-layout-outlet')

afterEach(cleanup)

interface Item {
  readonly id: string
  readonly title: string
}

const source = {
  getKey: (record: Item) => record.id,
  getLabel: (record: Item) => record.title,
  groupings: [],
  records: [{ id: 'ignored', title: 'Ignored source item' }],
}

const grouped = {
  ...source,
  groupings: [
    {
      getGroupId: () => 'science-fiction',
      id: 'genre',
      label: 'Genre',
      options: [{ id: 'science-fiction', label: 'Science fiction' }],
    },
  ],
}

const group = (id: string, titles: readonly string[], count: number) => ({
  count,
  grouping: 'external',
  id,
  label: `Group ${id}`,
  records: titles.map((title) => ({ id: title, title })),
  value: id,
})

const groups: CollectionGroup<Item>[] = [
  group('empty', [], 0),
  group('stable', ['Prepared item'], 900),
]

function Prepared({
  layout,
  prepared,
}: Readonly<{
  layout: CollectionLayout
  prepared: readonly CollectionGroup<Item>[]
}>) {
  return (
    <CollectionProvider
      collection={source}
      preferences={{ groupBy: 'undeclared', layout }}
    >
      <CollectionLayoutOutlet
        collection={source}
        emptyMessage="Nothing to show."
        groups={prepared}
        renderKanbanRecord={(record: Item) => record.title}
        renderListRecord={(record: Item) => record.title}
      />
    </CollectionProvider>
  )
}

describe('prepared groups', () => {
  test('the list draws them in order, with their own count', async () => {
    render(<Prepared layout="list" prepared={groups} />)

    await waitFor(() => screen.getByText('Prepared item'))
    const text = document.body.textContent ?? ''
    expect(text.indexOf('Group empty')).toBeLessThan(
      text.indexOf('Group stable'),
    )
    expect(screen.getByText('900')).not.toBeNull()
    expect(screen.queryByText('Ignored source item')).toBeNull()
  })

  test('the kanban draws them too', async () => {
    render(<Prepared layout="kanban" prepared={groups} />)

    await waitFor(() => screen.getAllByText('Prepared item'))
    expect(screen.queryByText('Ignored source item')).toBeNull()
  })

  test('an empty list of groups never falls back to the records', async () => {
    render(<Prepared layout="list" prepared={[]} />)

    await waitFor(() => screen.getByText('Nothing to show.'))
    expect(screen.queryByText('Ignored source item')).toBeNull()
  })
})

test('the list prop has its own empty message', async () => {
  const empty = { ...source, records: [] }
  render(
    <CollectionProvider
      collection={empty}
      preferences={{ groupBy: null, layout: 'list' }}
    >
      <CollectionLayoutOutlet
        collection={empty}
        emptyMessage="Nothing to show."
        list={{ emptyMessage: 'Nothing here yet.' }}
        renderListRecord={(record: Item) => record.title}
      />
    </CollectionProvider>,
  )

  await waitFor(() => screen.getByText('Nothing here yet.'))
  expect(screen.queryByText('Nothing to show.')).toBeNull()
})

function Loading({
  layout,
  list,
}: Readonly<{ layout: CollectionLayout; list?: { loading: boolean } }>) {
  const empty = { ...source, records: [] }
  const { table } = useDataGrid<Item>({
    columns: [{ accessorKey: 'title', header: 'Item' }],
    data: [],
    getRowId: (record) => record.id,
  })
  return (
    <CollectionProvider
      collection={empty}
      preferences={{ groupBy: null, layout }}
    >
      <CollectionLayoutOutlet
        calendar={{
          anchor: new Date('2026-10-14T12:00:00.000Z'),
          getRecordSchedule: () => null,
          mode: 'month',
          renderRecord: (record: Item) => record.title,
          timeZone: 'UTC',
        }}
        collection={empty}
        datagrid={{ 'aria-label': 'Items', table }}
        list={list}
        loading
        renderListRecord={(record: Item) => record.title}
      />
    </CollectionProvider>
  )
}

const root = (slot: string) =>
  waitFor(() => {
    const found = document.querySelector(`[data-slot="${slot}"]`)
    if (!found) throw new Error(`Missing ${slot}`)
    return found
  })

test('loading reaches the data grid and the calendar', async () => {
  render(<Loading layout="calendar" />)
  expect((await root('calendar-view')).getAttribute('aria-busy')).toBe('true')
  cleanup()

  render(<Loading layout="datagrid" />)
  expect(
    (await root('data-grid')).querySelector('[aria-busy="true"]'),
  ).not.toBeNull()
})

test('the loading of the layout wins over the one of the outlet', async () => {
  render(<Loading layout="list" />)
  expect((await root('list-view')).getAttribute('aria-busy')).toBe('true')
  cleanup()

  render(<Loading layout="list" list={{ loading: false }} />)
  expect((await root('list-view')).getAttribute('aria-busy')).toBeNull()
})

test('an uncontrolled provider starts on the kanban of the first grouping', () => {
  function Readout() {
    const { preferences } = useCollectionPreferences()
    return `${preferences.layout} by ${preferences.groupBy}`
  }
  render(
    <CollectionProvider collection={grouped}>
      <Readout />
    </CollectionProvider>,
  )

  expect(screen.getByText('kanban by genre')).not.toBeNull()
})
