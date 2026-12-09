import { afterEach, describe, expect, test } from 'bun:test'

await import('../test/dom')

const { cleanup, render, waitFor } = await import('@testing-library/react')
const { viewStatusLabels } = await import('@tc96/ui/lib/vocabulary')
const { Screen, records } = await import('../test/outlet-screen')
const { CollectionProvider } = await import('../store/collection-provider')
const { CollectionLayoutFallback } = await import(
  './collection-layout-fallback'
)
const { CollectionLayoutOutlet } = await import('./collection-layout-outlet')

afterEach(cleanup)

const notes = 'Carregando notas'

function FallbackScreen({
  layout,
  loadingLabel,
}: Readonly<{
  layout: 'calendar' | 'gallery' | 'kanban' | 'list'
  loadingLabel?: string
}>) {
  const collection = {
    getKey: (record: { id: string }) => record.id,
    getLabel: (record: { id: string }) => record.id,
    groupings: [],
    ...(loadingLabel ? { loadingLabel } : {}),
    records: [],
  }

  return (
    <CollectionProvider
      collection={collection}
      defaultPreferences={{ groupBy: null, layout }}
    >
      <CollectionLayoutFallback />
    </CollectionProvider>
  )
}
const skeletonLabels = (container: HTMLElement, slot: string) =>
  [
    ...container.querySelectorAll(`[data-slot="${slot}"] output[aria-label]`),
  ].map((node) => node.getAttribute('aria-label'))
const announcement = (container: HTMLElement) =>
  container.querySelector('[data-slot="collection-layout-reloading-status"]')
    ?.textContent

describe('the collection definition names its own loading', () => {
  test('labels the list skeleton of the first load with the definition text', async () => {
    const view = render(<Screen items={[]} loading loadingLabel={notes} />)
    await waitFor(() =>
      expect(
        view.container.querySelector('[data-slot="list-view"]'),
      ).not.toBeNull(),
    )

    const labels = skeletonLabels(view.container, 'list-view')
    expect(labels.length).toBeGreaterThan(0)
    expect(new Set(labels)).toEqual(new Set([notes]))
  })

  test('labels the kanban skeleton of the first load with the definition text', async () => {
    const view = render(
      <Screen items={[]} layout="kanban" loading loadingLabel={notes} />,
    )
    await waitFor(() =>
      expect(
        view.container.querySelector('[data-slot="kanban-view"]'),
      ).not.toBeNull(),
    )

    const labels = [
      ...view.container.querySelectorAll('output[aria-label]'),
    ].map((node) => node.getAttribute('aria-label'))
    expect(labels.length).toBeGreaterThan(0)
    expect(new Set(labels)).toEqual(new Set([notes]))
  })

  test('announces the definition text while it reloads with records', async () => {
    const view = render(<Screen items={records} loadingLabel={notes} />)
    await waitFor(() =>
      expect(view.container.textContent).toContain('Primeiro item'),
    )

    view.rerender(<Screen items={records} loading loadingLabel={notes} />)

    expect(announcement(view.container)).toBe(notes)
  })

  test('labels the fallback of every layout with the definition text', () => {
    const labelsOf = (layout: 'gallery' | 'kanban' | 'list') => {
      const view = render(
        <FallbackScreen layout={layout} loadingLabel={notes} />,
      )
      const labels = skeletonLabels(
        view.container,
        'collection-layout-fallback',
      )
      view.unmount()
      return labels
    }

    for (const layout of ['gallery', 'kanban', 'list'] as const) {
      const labels = labelsOf(layout)
      expect(labels.length).toBeGreaterThan(0)
      expect(new Set(labels)).toEqual(new Set([notes]))
    }
  })

  test('labels the calendar fallback with the definition text', () => {
    const view = render(
      <FallbackScreen layout="calendar" loadingLabel={notes} />,
    )

    expect(
      view.container
        .querySelector('[data-slot="collection-layout-fallback"]')
        ?.getAttribute('aria-label'),
    ).toBe(notes)
  })

  test('lets a block loadingLabel win over the definition text', async () => {
    const collection = {
      getKey: (record: { id: string }) => record.id,
      getLabel: (record: { id: string }) => record.id,
      groupings: [],
      loadingLabel: notes,
      records: [],
    }
    const view = render(
      <CollectionProvider
        collection={collection}
        defaultPreferences={{ groupBy: null, layout: 'list' }}
      >
        <CollectionLayoutOutlet
          collection={collection}
          list={{ loadingLabel: 'Carregando tarefas' }}
          loading
          renderListRecord={(record: { id: string }) => record.id}
        />
      </CollectionProvider>,
    )
    await waitFor(() =>
      expect(
        view.container.querySelector('[data-slot="list-view"]'),
      ).not.toBeNull(),
    )

    expect(new Set(skeletonLabels(view.container, 'list-view'))).toEqual(
      new Set(['Carregando tarefas']),
    )
  })

  test('keeps the generic labels when the definition has no text', async () => {
    const fallback = render(<FallbackScreen layout="list" />)
    const fallbackLabels = skeletonLabels(
      fallback.container,
      'collection-layout-fallback',
    )
    expect(fallbackLabels.length).toBeGreaterThan(0)
    expect(fallbackLabels).not.toContain(notes)
    fallback.unmount()

    const calendar = render(<FallbackScreen layout="calendar" />)
    expect(
      calendar.container
        .querySelector('[data-slot="collection-layout-fallback"]')
        ?.getAttribute('aria-label'),
    ).toBe(viewStatusLabels.loadingAppointment)
    calendar.unmount()

    const view = render(<Screen items={records} />)
    await waitFor(() =>
      expect(view.container.textContent).toContain('Primeiro item'),
    )

    view.rerender(<Screen items={records} loading />)

    expect(announcement(view.container)).toBe(viewStatusLabels.loadingRow)
  })
})
