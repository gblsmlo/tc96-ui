import { afterEach, describe, expect, test } from 'bun:test'

await import('../test/dom')

const { cleanup, render } = await import('@testing-library/react')
const { CollectionProvider } = await import('../store/collection-provider')
const { CollectionLayoutOutlet } = await import('./collection-layout-outlet')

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
})
