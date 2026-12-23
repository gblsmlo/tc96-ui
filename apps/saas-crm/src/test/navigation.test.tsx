import { describe, expect, test } from 'vitest'
import { page, userEvent } from 'vitest/browser'
import { renderApp } from './render-app.tsx'

const menu = () => page.getByRole('navigation', { name: 'Navegação principal' })
const breadcrumb = () =>
  page.getByRole('navigation', { name: 'Trilha de navegação' })

describe('login', () => {
  test('opens with no app shell and leads to the tasks', async () => {
    const { router } = renderApp('/login')
    await expect.element(page.getByLabelText('E-mail')).toBeVisible()
    await expect.element(menu()).not.toBeInTheDocument()

    await page.getByLabelText('E-mail').fill('marina@tc96.example')
    await page.getByRole('textbox', { name: 'Senha' }).fill('segredo-123')
    await userEvent.keyboard('{Enter}')

    await expect.element(menu()).toBeVisible()
    expect(router.state.location.pathname).toBe('/tasks')
  })
})

test('the start of the app is the tasks page, inside the app shell', async () => {
  renderApp('/')
  await expect
    .element(page.getByRole('heading', { level: 1, name: 'Tarefas' }))
    .toBeVisible()
  await expect
    .element(menu().getByRole('link', { name: 'Tarefas' }))
    .toHaveAttribute('aria-current', 'page')
  await expect.element(breadcrumb()).toHaveTextContent('Tarefas')
})

test('the theme chosen in the app shell stays after the sign out', async () => {
  const { router } = renderApp('/tasks')
  await page.getByRole('button', { name: /Marina Costa/ }).click()
  await page.getByRole('menuitemradio', { name: 'Escuro' }).click()
  await expect.poll(() => document.documentElement.className).toContain('dark')

  await router.navigate({ to: '/login' })
  await expect.element(page.getByLabelText('E-mail')).toBeVisible()
  expect(document.documentElement.classList.contains('dark')).toBe(true)
})

test.each([
  ['Negócios', '/deals'],
  ['Contatos', '/contacts'],
  ['Tarefas', '/tasks'],
  ['Empresas', '/companies'],
  ['Agenda', '/calendar'],
  ['Configurações', '/settings'],
])('the menu item %s leads to its page', async (name, path) => {
  const { router } = renderApp(path === '/tasks' ? '/deals' : '/tasks')
  await menu().getByRole('link', { name }).click()
  await expect
    .element(page.getByRole('heading', { level: 1, name }))
    .toBeVisible()
  await expect
    .element(menu().getByRole('link', { name }))
    .toHaveAttribute('aria-current', 'page')
  expect(router.state.location.pathname).toBe(path)
})

test('a reload at the page of a contact opens it, under Contatos', async () => {
  renderApp('/contacts/person-101')
  await expect
    .element(page.getByRole('heading', { level: 1, name: 'Helena Prado' }))
    .toBeVisible()
  await expect
    .element(menu().getByRole('link', { name: 'Contatos' }))
    .toHaveAttribute('aria-current', 'page')
  await expect.element(breadcrumb()).toHaveTextContent('Contato')
})
