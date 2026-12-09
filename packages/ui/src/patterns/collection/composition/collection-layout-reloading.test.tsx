import { afterEach, describe, expect, test } from 'bun:test'

await import('../test/dom')

const { cleanup, render, waitFor } = await import('@testing-library/react')
const { Screen, nextButton, records } = await import('../test/outlet-screen')

afterEach(cleanup)

describe('CollectionLayoutOutlet reload rule', () => {
  test('keeps the rows, dimmed and busy, when it loads with records on screen', async () => {
    const view = render(<Screen items={records} />)
    await waitFor(() =>
      expect(view.container.textContent).toContain('Primeiro item'),
    )

    view.rerender(<Screen items={records} loading />)

    const wrapper = view.container.querySelector(
      '[data-slot="collection-layout-reloading"]',
    )
    expect(wrapper?.getAttribute('aria-busy')).toBe('true')
    expect(wrapper?.hasAttribute('inert')).toBe(true)
    expect(view.container.textContent).toContain('Primeiro item')
    expect(
      view.container.querySelectorAll('[data-slot="list-view"] output').length,
    ).toBe(0)
    expect(
      view.container.querySelector(
        '[data-slot="collection-layout-reloading-status"]',
      )?.textContent,
    ).not.toBe('')

    view.rerender(<Screen items={records} />)
    expect(
      view.container
        .querySelector('[data-slot="collection-layout-reloading"]')
        ?.hasAttribute('aria-busy'),
    ).toBe(false)
  })

  test('draws the layout skeleton when it loads with no records', async () => {
    const view = render(<Screen items={[]} loading />)
    await waitFor(() =>
      expect(
        view.container.querySelector('[data-slot="list-view"]'),
      ).not.toBeNull(),
    )

    expect(
      view.container
        .querySelector('[data-slot="list-view"]')
        ?.getAttribute('aria-busy'),
    ).toBe('true')
    expect(
      view.container
        .querySelector('[data-slot="collection-layout-reloading"]')
        ?.hasAttribute('aria-busy'),
    ).toBe(false)
  })
})
