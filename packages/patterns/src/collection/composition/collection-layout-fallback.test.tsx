import { afterEach, beforeEach, describe, expect, test } from 'bun:test'
import type { CollectionLayoutOutlet as OutletComponent } from './collection-layout-outlet'

await import('../test/dom')

const { cleanup, render, waitFor } = await import('@testing-library/react')
const { CollectionProvider } = await import('../store/collection-provider')
const { useDataTable } = await import('../../data-table/use-data-table')
const { CollectionLayoutFallback } =
  await import('./collection-layout-fallback')
const { importFreshOutlet } = await import('../test/fresh-outlet')

let CollectionLayoutOutlet: typeof OutletComponent

beforeEach(async () => {
  CollectionLayoutOutlet = (await importFreshOutlet()).CollectionLayoutOutlet
})
afterEach(cleanup)

const collection = {
  getKey: (record: { id: string }) => record.id,
  getLabel: (record: { id: string }) => record.id,
  groupings: [],
  records: [{ id: 'a' }],
}

describe('CollectionLayoutOutlet fallback', () => {
  test('shows the fallback prop instead of the default skeleton while the layout loads', () => {
    const { container } = render(
      <CollectionProvider
        collection={collection}
        defaultPreferences={{ groupBy: null, layout: 'list' }}
      >
        <CollectionLayoutOutlet
          collection={collection}
          fallback={<p data-slot="custom-fallback">Carregando</p>}
          renderListRecord={(record: { id: string }) => record.id}
        />
      </CollectionProvider>,
    )

    expect(
      container.querySelector('[data-slot="custom-fallback"]'),
    ).not.toBeNull()
    expect(
      container.querySelector('[data-slot="collection-layout-fallback"]'),
    ).toBeNull()
  })
  test('the data grid shows the table of its columns until its own skeleton loads', async () => {
    function GridFallback() {
      const { table } = useDataTable<{ id: string }>({
        columns: [{ accessorKey: 'id', header: 'Code' }],
        data: [],
        getRowId: (record) => record.id,
      })
      return (
        <CollectionProvider
          collection={collection}
          defaultPreferences={{ groupBy: null, layout: 'datagrid' }}
        >
          <CollectionLayoutFallback datagrid={{ table: table as never }} />
        </CollectionProvider>
      )
    }
    const { container } = render(<GridFallback />)

    expect(container.textContent).toContain('Code')
    expect(container.querySelectorAll('tbody tr').length).toBeGreaterThan(0)

    await waitFor(() =>
      expect(container.querySelector('[role="grid"]')).not.toBeNull(),
    )
    expect(container.textContent).toContain('Code')
  })

  test('the calendar shows skeleton rows until its own skeleton loads', async () => {
    const { container } = render(
      <CollectionProvider
        collection={collection}
        defaultPreferences={{ groupBy: null, layout: 'calendar' }}
      >
        <CollectionLayoutFallback />
      </CollectionProvider>,
    )
    const busy = () => container.querySelectorAll('output[aria-busy="true"]')

    expect(busy().length).toBeGreaterThan(0)

    await waitFor(() =>
      expect(container.querySelector('[data-calendar-mode]')).not.toBeNull(),
    )
    expect(busy().length).toBeGreaterThan(0)
  })
})
