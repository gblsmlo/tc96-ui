import { afterEach, describe, expect, test } from 'vitest'
import { page } from 'vitest/browser'
import { appPages, pageLoaded } from './pages.ts'
import { renderApp } from './render-app.tsx'

const scrolls = (element: Element) =>
  element.scrollHeight > element.clientHeight &&
  ['auto', 'scroll'].includes(getComputedStyle(element).overflowY)

const pageScrollers =
  '[data-slot="collection-content"], [data-slot^="scroll-area"]'

afterEach(() => page.viewport(1440, 900))

test.each(appPages)(
  '$path scrolls in its own body, never in the frame or the shell',
  async ({ path, title }) => {
    await page.viewport(1440, 640)
    renderApp(path)
    await pageLoaded(title)

    const outside = [...document.querySelectorAll('main, main *')]
      .filter(scrolls)
      .filter((element) => !element.closest(pageScrollers))
    expect(outside).toEqual([])
    expect(document.documentElement.scrollHeight).toBe(window.innerHeight)
  },
)

test.each(appPages)(
  '$path names itself only in the breadcrumb',
  async ({ path, title }) => {
    renderApp(path)
    await pageLoaded(title)
    const shown = page
      .getByRole('heading', { exact: true, name: title })
      .elements()
      .filter((heading) => heading.getBoundingClientRect().width > 1)
    expect(shown).toEqual([])
  },
)

describe('on a phone', () => {
  const overlaps = (a: DOMRect, b: DOMRect) =>
    a.left < b.right - 1 &&
    b.left < a.right - 1 &&
    a.top < b.bottom - 1 &&
    b.top < a.bottom - 1

  test.each(appPages)('$path fits the width', async ({ path, title }) => {
    await page.viewport(390, 844)
    renderApp(path)
    await pageLoaded(title)
    expect(document.documentElement.scrollWidth).toBe(390)
  })

  test('the controls of the transactions are apart and inside the screen', async () => {
    await page.viewport(390, 844)
    renderApp('/transactions')
    await pageLoaded('Transações')
    const controls = page
      .getByRole('toolbar', { name: 'Controles' })
      .element()
      .querySelectorAll('button, input')
    const boxes = [...controls].map((control) =>
      control.getBoundingClientRect(),
    )
    expect(boxes.length).toBeGreaterThan(2)
    expect(boxes.filter(({ right }) => right > 390)).toEqual([])
    expect(
      boxes.flatMap((box, index) =>
        boxes.slice(index + 1).filter((other) => overlaps(box, other)),
      ),
    ).toEqual([])
  })
})
