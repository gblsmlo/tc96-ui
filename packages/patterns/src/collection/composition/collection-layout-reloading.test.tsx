import { afterEach, describe, expect, jest, test } from 'bun:test'

await import('../test/dom')

const { act, cleanup, render, renderHook, waitFor } =
  await import('@testing-library/react')
const { Screen, records } = await import('../test/outlet-screen')
const { useDelayedBusy } = await import('../shared/hooks/use-delayed-busy')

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
    expect(wrapper?.hasAttribute('data-reloading')).toBe(false)
    await waitFor(() =>
      expect(wrapper?.hasAttribute('data-reloading')).toBe(true),
    )
    expect(wrapper?.classList.contains('opacity-60')).toBe(true)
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

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

describe('useDelayedBusy', () => {
  const timing = { delayMs: 40, minDurationMs: 80 }

  afterEach(() => jest.useRealTimers())

  test('stays false when the busy time ends before the delay', async () => {
    const hook = renderHook(({ busy }) => useDelayedBusy(busy, timing), {
      initialProps: { busy: true },
    })
    expect(hook.result.current).toBe(false)

    await act(() => sleep(10))
    hook.rerender({ busy: false })
    await act(() => sleep(60))
    expect(hook.result.current).toBe(false)
  })

  test('once shown, stays shown for the minimum even when busy ends', () => {
    jest.useFakeTimers()
    const hook = renderHook(({ busy }) => useDelayedBusy(busy, timing), {
      initialProps: { busy: true },
    })
    act(() => jest.advanceTimersByTime(timing.delayMs))
    expect(hook.result.current).toBe(true)

    hook.rerender({ busy: false })
    act(() => jest.advanceTimersByTime(timing.minDurationMs - 1))
    expect(hook.result.current).toBe(true)
    act(() => jest.advanceTimersByTime(1))
    expect(hook.result.current).toBe(false)
  })
})
