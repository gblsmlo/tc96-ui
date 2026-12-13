import { afterEach, beforeEach, describe, expect, test } from 'bun:test'
import type { CollectionLayoutOutlet as OutletComponent } from './collection-layout-outlet'

await import('../test/dom')

const { cleanup, render, waitFor } = await import('@testing-library/react')
const { Screen, nextButton, records } = await import('../test/outlet-screen')
const { importFreshOutlet } = await import('../test/fresh-outlet')

let FreshOutlet: typeof OutletComponent

beforeEach(async () => {
  FreshOutlet = (await importFreshOutlet()).CollectionLayoutOutlet
})
afterEach(cleanup)

describe('CollectionLayoutOutlet footer while the layout code loads', () => {
  test.each(['kanban'] as const)(
    'keeps the %s footer busy, disabled and in place until the layout is on screen',
    async (layout) => {
      const view = render(
        <Screen items={records} layout={layout} Outlet={FreshOutlet} />,
      )
      const footer = view.container.querySelector(
        '[data-slot="collection-pagination"]',
      )
      const parent = footer?.parentElement
      const position = Array.from(parent?.children ?? []).indexOf(
        footer as Element,
      )

      expect(
        view.container.querySelector(
          '[data-slot="collection-layout-fallback"]',
        ),
      ).not.toBeNull()
      expect(footer?.getAttribute('aria-busy')).toBe('true')
      expect(nextButton(view.container)?.disabled).toBe(true)

      await waitFor(() =>
        expect(
          view.container.querySelector(`[data-slot="${layout}-view"]`),
        ).not.toBeNull(),
      )
      await waitFor(() =>
        expect(nextButton(view.container)?.disabled).toBe(false),
      )

      const after = view.container.querySelector(
        '[data-slot="collection-pagination"]',
      )
      expect(after).toBe(footer)
      expect(after?.hasAttribute('aria-busy')).toBe(false)
      expect(
        Array.from(after?.parentElement?.children ?? []).indexOf(
          after as Element,
        ),
      ).toBe(position)
    },
  )
})
