import { expect, test } from 'vitest'
import { page } from 'vitest/browser'
import { renderApp } from './render-app.tsx'

const menu = () => page.getByRole('navigation', { name: 'Navegação principal' })
const breadcrumb = () =>
  page.getByRole('navigation', { name: 'Trilha de navegação' })

test('the start of the app is the entries, with no sign out', async () => {
  const { router } = renderApp('/')
  await expect.element(breadcrumb()).toHaveTextContent('Lançamentos')
  expect(router.state.location.pathname).toBe('/entries')

  await page.getByRole('button', { name: /Rafael Lima.*@/ }).click()
  await expect
    .element(page.getByRole('menuitemradio', { name: 'Escuro' }))
    .toBeVisible()
  await expect
    .element(page.getByRole('menuitem', { name: 'Sair' }))
    .not.toBeInTheDocument()
})

test('the menu item of a reload at the entries is the current one, and leads to them', async () => {
  const { router } = renderApp('/entries')
  const item = menu().getByRole('link', { name: 'Lançamentos' })
  await expect.element(item).toHaveAttribute('aria-current', 'page')
  await item.click()
  await expect
    .element(page.getByRole('heading', { level: 1, name: 'Lançamentos' }))
    .toBeVisible()
  await expect.element(breadcrumb()).toHaveTextContent('Lançamentos')
  expect(router.state.location.pathname).toBe('/entries')
})
