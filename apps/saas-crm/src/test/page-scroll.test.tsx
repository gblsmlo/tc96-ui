import { afterEach, expect, test } from 'vitest'
import { page } from 'vitest/browser'
import { renderApp } from './render-app.tsx'

const scrolls = (element: Element) =>
  element.scrollHeight > element.clientHeight &&
  ['auto', 'scroll'].includes(getComputedStyle(element).overflowY)

const ancestorsOf = (element: Element): Element[] =>
  element.parentElement
    ? [element.parentElement, ...ancestorsOf(element.parentElement)]
    : []

afterEach(() => page.viewport(1440, 900))

test.each(['/tasks', '/deals', '/contacts', '/companies', '/calendar'])(
  '%s scrolls in the body of its collection, never in the page',
  async (path) => {
    await page.viewport(1440, 640)
    renderApp(path)
    const content = () =>
      document.querySelector('[data-slot="collection-content"]')
    await expect
      .poll(() => [...(content()?.querySelectorAll('*') ?? [])].some(scrolls))
      .toBe(true)

    const collection = content() as Element
    expect(ancestorsOf(collection).filter(scrolls)).toEqual([])
    expect(document.documentElement.scrollHeight).toBe(window.innerHeight)
    expect(collection.getBoundingClientRect().bottom).toBeLessThanOrEqual(
      window.innerHeight,
    )
  },
)

test.each([
  ['/tasks', 'Tarefas'],
  ['/deals', 'Negócios'],
  ['/contacts', 'Contatos'],
  ['/companies', 'Empresas'],
  ['/calendar', 'Agenda'],
  ['/settings', 'Configurações'],
])('%s names itself only in the breadcrumb', async (path, name) => {
  renderApp(path)
  await expect
    .element(page.getByRole('heading', { level: 1, name }))
    .toBeInTheDocument()
  await expect
    .poll(() => document.querySelector('[aria-busy="true"]'))
    .toBeNull()
  const shown = page
    .getByRole('heading', { exact: true, name })
    .elements()
    .filter((heading) => heading.getBoundingClientRect().width > 1)
  expect(shown).toEqual([])
})
