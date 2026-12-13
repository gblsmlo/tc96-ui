import { afterEach, beforeEach, describe, expect, test } from 'bun:test'
import type { ReactElement } from 'react'
import type { CollectionLayoutOutlet as OutletComponent } from './collection-layout-outlet'

await import('../test/dom')

const { cleanup, render, waitFor } = await import('@testing-library/react')
const { useDataTable } = await import('../../data-table/use-data-table')
const { CollectionProvider } = await import('../store/collection-provider')
const { importFreshOutlet } = await import('../test/fresh-outlet')

let CollectionLayoutOutlet: typeof OutletComponent

beforeEach(async () => {
  CollectionLayoutOutlet = (await importFreshOutlet()).CollectionLayoutOutlet
})
afterEach(cleanup)

interface Item {
  id: string
  title: string
}

const collection = {
  getKey: (record: Item) => record.id,
  getLabel: (record: Item) => record.title,
  groupings: [],
  records: [{ id: 'a', title: 'Primeiro item' }],
}

const groupedCollection = {
  ...collection,
  groupings: [
    {
      getGroupId: (record: Item) => record.id,
      id: 'status',
      label: 'Status',
      options: [{ id: 'a', label: 'A' }],
    },
  ],
}

function Outlet({
  layout,
  loading = false,
  empty = false,
  withGalleryRenderer = true,
  withKanbanRenderer = true,
  withListRenderer = true,
}: Readonly<{
  layout: 'calendar' | 'datatable' | 'gallery' | 'kanban' | 'list'
  loading?: boolean
  empty?: boolean
  withGalleryRenderer?: boolean
  withKanbanRenderer?: boolean
  withListRenderer?: boolean
}>): ReactElement {
  const base = layout === 'kanban' ? groupedCollection : collection
  const used = empty ? { ...base, records: [] } : base
  return (
    <CollectionProvider
      collection={used}
      defaultPreferences={{
        groupBy: layout === 'kanban' ? 'status' : null,
        layout,
      }}
    >
      <CollectionLayoutOutlet
        collection={used}
        loading={loading}
        {...(withGalleryRenderer
          ? { renderGalleryRecord: (record: Item) => record.title }
          : {})}
        {...(withKanbanRenderer
          ? { renderKanbanRecord: (record: Item) => record.title }
          : {})}
        {...(withListRenderer
          ? { renderListRecord: (record: Item) => record.title }
          : {})}
      />
    </CollectionProvider>
  )
}

describe('CollectionLayoutOutlet', () => {
  test('requires the props of the views that need consumer configuration', () => {
    const originalError = console.error
    console.error = () => undefined
    try {
      expect(() => render(<Outlet layout="datatable" />)).toThrow(
        'o layout "datatable" exige a prop `datatable`',
      )
      expect(() => render(<Outlet layout="calendar" />)).toThrow(
        'o layout "calendar" exige a prop `calendar`',
      )
      expect(() =>
        render(<Outlet layout="gallery" withGalleryRenderer={false} />),
      ).toThrow('o layout "gallery" exige a prop `renderGalleryRecord`')
      expect(() =>
        render(<Outlet layout="kanban" withKanbanRenderer={false} />),
      ).toThrow('o layout "kanban" exige a prop `renderKanbanRecord`')
      expect(() =>
        render(<Outlet layout="list" withListRenderer={false} />),
      ).toThrow('o layout "list" exige a prop `renderListRecord`')
    } finally {
      console.error = originalError
    }
  })

  const fallbackSelector = '[data-slot="collection-layout-fallback"]'
  const busySelector = 'output[aria-busy="true"]'

  test.each([
    ['list', '[data-slot="list-view"]'],
    ['gallery', '[data-slot="gallery-view"]'],
    ['kanban', '[data-slot="kanban-view"]'],
  ] as const)(
    'shows skeleton rows, never an empty area, while the %s layout loads its code',
    async (layout, loaded) => {
      const { container } = render(<Outlet empty layout={layout} loading />)

      const fallback = container.querySelector(fallbackSelector)
      expect(fallback).not.toBeNull()
      expect(fallback?.querySelectorAll(busySelector).length).toBeGreaterThan(0)

      await waitFor(() =>
        expect(container.querySelector(loaded)).not.toBeNull(),
      )
      expect(container.querySelector(fallbackSelector)).toBeNull()
      expect(container.querySelectorAll(busySelector).length).toBeGreaterThan(0)
    },
  )

  test('shows the table header and skeleton rows while the datatable layout loads its code', async () => {
    function TableOutlet() {
      const { table } = useDataTable<Item>({
        columns: [{ accessorKey: 'title', header: 'Título' }],
        data: [],
        getRowId: (record) => record.id,
      })
      return (
        <CollectionProvider
          collection={collection}
          defaultPreferences={{ groupBy: null, layout: 'datatable' }}
        >
          <CollectionLayoutOutlet
            collection={{ ...collection, records: [] }}
            datatable={{ table }}
            loading
          />
        </CollectionProvider>
      )
    }
    const { container } = render(<TableOutlet />)

    const fallback = container.querySelector(fallbackSelector)
    expect(fallback).not.toBeNull()
    expect(fallback?.textContent).toContain('Título')
    expect(fallback?.querySelectorAll('tbody tr').length).toBeGreaterThan(0)

    await waitFor(() =>
      expect(
        container.querySelector('[data-slot="data-table"]'),
      ).not.toBeNull(),
    )
    expect(container.querySelector(fallbackSelector)).toBeNull()
    expect(container.querySelectorAll('tbody tr').length).toBeGreaterThan(0)
  })
})
