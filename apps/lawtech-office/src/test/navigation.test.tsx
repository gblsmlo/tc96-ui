import { expect, test } from 'vitest'
import { page } from 'vitest/browser'
import { renderApp } from './render-app.tsx'

const menu = () => page.getByRole('navigation', { name: 'Navegação principal' })
const breadcrumb = () =>
  page.getByRole('navigation', { name: 'Trilha de navegação' })

test('the start of the app is the inbox, with no sign out', async () => {
  const { router } = renderApp('/')
  await expect.element(breadcrumb()).toHaveTextContent('Caixa de entrada')
  expect(router.state.location.pathname).toBe('/inbox')

  await page.getByRole('button', { name: /Helena Prado.*@/ }).click()
  await expect
    .element(page.getByRole('menuitemradio', { name: 'Escuro' }))
    .toBeVisible()
  await expect
    .element(page.getByRole('menuitem', { name: 'Sair' }))
    .not.toBeInTheDocument()
})

test.each([
  ['Caixa de entrada', '/inbox', '/matters'],
  ['Processos', '/matters', '/inbox'],
])('the menu item %s leads to its page', async (name, path, from) => {
  const { router } = renderApp(from)
  await menu().getByRole('link', { name }).click()
  await expect
    .element(page.getByRole('heading', { level: 1, name }))
    .toBeInTheDocument()
  await expect
    .element(menu().getByRole('link', { name }))
    .toHaveAttribute('aria-current', 'page')
  await expect.element(breadcrumb()).toHaveTextContent(name)
  expect(router.state.location.pathname).toBe(path)
})

test('a reload at the processes opens them', async () => {
  renderApp('/matters')
  await expect
    .element(page.getByRole('heading', { level: 1, name: 'Processos' }))
    .toBeVisible()
  await expect
    .element(menu().getByRole('link', { name: 'Processos' }))
    .toHaveAttribute('aria-current', 'page')
  await expect.element(breadcrumb()).toHaveTextContent('Processos')
})
