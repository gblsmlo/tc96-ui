import { afterEach, beforeEach, describe, expect, test } from 'bun:test'
import type { CollectionLayoutOutlet as OutletComponent } from './collection-layout-outlet'
import { enVocabularyLabels } from '@tc96/primitives/lib/vocabulary'

await import('../test/dom')

const { cleanup, render, waitFor } = await import('@testing-library/react')
const { CollectionProvider } = await import('../store/collection-provider')
const { useDataTable } = await import('../../data-table/use-data-table')
const { CollectionLayoutFallback } =
  await import('./collection-layout-fallback')
const { importFreshOutlet } = await import('../test/fresh-outlet')

const { createCollectionColumns } =
  await import('../components/collection-columns')
const { collectionType, defineCollection } = await import('../core-definition')
const { resolveCollectionColumns } =
  await import('../lib/resolve-collection-columns')
const { resolveCollectionTexts } =
  await import('../lib/resolve-collection-texts')

const tasks = defineCollection({
  key: 'fallback',
  record: {
    type: collectionType<{ id: string; name: string; owner: string }>(),
    key: 'id',
    label: 'name',
  },
  layouts: { datagrid: true, datatable: true },
  columns: [{ id: 'name', sort: 'name' }, { id: 'owner' }],
  selection: true,
  sorts: ['name'],
  labels: {
    columns: { name: 'Name', owner: 'Owner' },
    sorts: { name: 'Name' },
  },
})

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

  test.each(['day', 'week', 'month'] as const)(
    'the %s calendar shows no list rows, then the loading of CalendarView',
    async (mode) => {
      const { container } = render(
        <CollectionProvider
          collection={{ ...collection, records: [] }}
          defaultPreferences={{ groupBy: null, layout: 'calendar' }}
        >
          <CollectionLayoutOutlet
            calendar={{
              anchor: new Date('2027-01-04T12:00:00Z'),
              getRecordSchedule: () => null,
              mode,
              renderRecord: () => null,
              timeZone: 'UTC',
            }}
            collection={{ ...collection, records: [] }}
            loading
          />
        </CollectionProvider>,
      )
      const count = (selector: string) =>
        container.querySelectorAll(selector).length

      expect(count('[data-slot="collection-layout-fallback"]')).toBe(1)
      expect(count('output[aria-busy="true"]')).toBe(1)
      expect(count('[data-slot="skeleton"]')).toBe(0)

      await waitFor(() =>
        expect(
          count(
            `[data-calendar-mode="${mode}"] [data-slot="calendar-item-skeleton"]`,
          ),
        ).toBeGreaterThan(0),
      )
      expect(count('[data-slot="collection-layout-fallback"]')).toBe(0)
    },
  )

  test.each(['datagrid', 'datatable'] as const)(
    'the %s shows its header before the table engine is here',
    async (layout) => {
      const columns = createCollectionColumns({
        definition: tasks,
        descriptions: resolveCollectionColumns(tasks),
        hasRowMenu: false,
        onHeaderSort: () => {},
        texts: resolveCollectionTexts(tasks, enVocabularyLabels),
      })
      const { container } = render(
        <CollectionProvider
          collection={collection}
          defaultPreferences={{ groupBy: null, layout }}
        >
          <CollectionLayoutFallback
            {...{
              [layout]: {
                engine: {
                  columnVisibility: { owner: false },
                  columns,
                  data: [],
                  sorting: [{ desc: true, id: 'name' }],
                },
              },
            }}
          />
        </CollectionProvider>,
      )

      const headers = [
        ...container.querySelectorAll('th, [role="columnheader"]'),
      ]
      expect(headers.map((cell) => cell.textContent)).toEqual(['', 'Name'])
      expect(headers[0]?.querySelector('[role="checkbox"]')).not.toBeNull()
      expect(
        headers[1]
          ?.querySelector('[data-slot="collection-sort-header"]')
          ?.getAttribute('data-sorted'),
      ).toBe('desc')

      if (layout === 'datagrid')
        await waitFor(() =>
          expect(container.querySelector('[role="grid"]')).not.toBeNull(),
        )
      expect(container.textContent).toContain('Name')
      expect(container.textContent).not.toContain('Owner')
    },
  )
})
