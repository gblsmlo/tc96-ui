import { afterEach, beforeEach, describe, expect, test } from 'bun:test'
import type { CollectionLayoutOutlet as OutletComponent } from './collection-layout-outlet'

await import('../test/dom')

const { cleanup, render, waitFor } = await import('@testing-library/react')
const { Screen } = await import('../test/outlet-screen')
const { importFreshOutlet } = await import('../test/fresh-outlet')

let FreshOutlet: typeof OutletComponent

beforeEach(async () => {
  FreshOutlet = (await importFreshOutlet()).CollectionLayoutOutlet
})
afterEach(cleanup)

describe('CollectionLayoutOutlet loading rows', () => {
  test('the loading fallback and the loaded loading state draw the same number of list rows', async () => {
    const view = render(<Screen items={[]} loading Outlet={FreshOutlet} />)
    const rows = (root: ParentNode) =>
      root.querySelectorAll('output[aria-busy="true"]').length
    const before = rows(
      view.container.querySelector(
        '[data-slot="collection-layout-fallback"]',
      ) as Element,
    )
    await waitFor(() =>
      expect(
        view.container.querySelector('[data-slot="list-view"]'),
      ).not.toBeNull(),
    )

    expect(before).toBeGreaterThan(0)
    expect(
      rows(view.container.querySelector('[data-slot="list-view"]') as Element),
    ).toBe(before)
  })
})
