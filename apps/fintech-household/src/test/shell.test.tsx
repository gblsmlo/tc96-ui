import { http, HttpResponse } from 'msw/http'
import { describe, expect, test } from 'vitest'
import { page, userEvent } from 'vitest/browser'
import { worker } from '../mocks/browser.ts'
import { store } from '../mocks/store.ts'
import { renderApp } from './render-app.tsx'

const menu = () => page.getByRole('navigation', { name: 'Navegação principal' })
const settingsMenu = () =>
  page.getByRole('navigation', { name: 'Navegação de configurações' })
const breadcrumb = () =>
  page.getByRole('navigation', { name: 'Trilha de navegação' })
const heading = (name: string) => page.getByRole('heading', { level: 1, name })
const switcher = () => page.getByRole('button', { name: /Família Souza Lima/ })
const bell = () => page.getByRole('button', { name: /^Notificações/ })

const signIn = async (email: string) => {
  await page.getByLabelText('E-mail').fill(email)
  await page.getByRole('textbox', { name: 'Senha' }).fill('segredo-123')
  await userEvent.keyboard('{Enter}')
}

describe('the session', () => {
  test('AC-3: a person with no session signs in and returns to the page they asked for', async () => {
    const { router } = renderApp('/budget?month=2026-11', { session: null })
    await expect.element(page.getByLabelText('E-mail')).toBeVisible()
    await expect.element(menu()).not.toBeInTheDocument()
    expect(router.state.location.pathname).toBe('/login')

    await signIn('caio@souzalima.example')
    await expect.element(heading('Orçamento')).toBeInTheDocument()
    expect(router.state.location.href).toBe('/budget?month=2026-11')
    await expect
      .element(page.getByRole('button', { name: /Caio Lima/ }))
      .toBeVisible()
  })

  test('an unknown address is refused with the message of the server', async () => {
    const { router } = renderApp('/login', { session: null })
    await signIn('ninguem@souzalima.example')
    await expect
      .element(page.getByRole('alert'))
      .toHaveTextContent('E-mail ou senha incorretos.')
    expect(router.state.location.pathname).toBe('/login')
  })

  test.each(['https://evil.example', '//evil.example', '/\\evil.example', ''])(
    'the return address %j falls back to the overview',
    async (address) => {
      const { router } = renderApp(
        `/login?redirect=${encodeURIComponent(address)}`,
        { session: null },
      )
      await signIn('helena@souzalima.example')
      await expect.poll(() => router.state.location.pathname).toBe('/overview')
    },
  )

  test('AC-3: signing out leads to the login, and the app asks for it again', async () => {
    const { router } = renderApp('/goals')
    await page.getByRole('button', { name: /Helena Souza/ }).click()
    await page.getByRole('menuitem', { name: 'Sair' }).click()
    await expect.element(page.getByLabelText('E-mail')).toBeVisible()
    expect(router.state.location.pathname).toBe('/login')
    expect(store.session).toBeNull()

    await router.navigate({ to: '/goals' })
    await expect
      .poll(() => router.state.location.href)
      .toBe('/login?redirect=%2Fgoals')
  })

  test('a person with no organization is sent to the welcome', async () => {
    store.members = store.members.filter(({ personId }) => personId !== 'lucia')
    const { router } = renderApp('/overview', {
      session: { personId: 'lucia', workspaceId: null },
    })
    await expect.poll(() => router.state.location.pathname).toBe('/welcome')
  })

  test('when the session cannot be read, the retry opens the app', async () => {
    worker.use(
      http.get('/api/session', () => HttpResponse.json(null, { status: 500 })),
    )
    renderApp('/overview')
    const retry = page.getByRole('button', { name: 'Tentar novamente' })
    await expect.element(retry).toBeVisible()
    worker.resetHandlers()
    await retry.click()
    await expect.element(menu()).toBeVisible()
  })
})

describe('the workspaces', () => {
  test('AC-1: the switcher names the organization and offers no workspace of Caio', async () => {
    renderApp('/overview')
    await expect
      .element(switcher())
      .toHaveTextContent('Casa · Família Souza Lima')
    await switcher().click()
    await expect
      .element(page.getByRole('menuitemradio', { name: 'Casa' }))
      .toHaveAttribute('aria-checked', 'true')
    await expect
      .element(page.getByRole('menuitemradio', { name: 'Helena' }))
      .toBeVisible()
    await expect
      .element(page.getByRole('menuitemradio', { name: 'Caio' }))
      .not.toBeInTheDocument()
  })

  test('changing it is saved in the session and stays through the pages', async () => {
    const { router } = renderApp('/budget')
    await switcher().click()
    await page.getByRole('menuitemradio', { name: 'Helena' }).click()
    await expect
      .element(switcher())
      .toHaveTextContent('Separada · Família Souza Lima')
    expect(store.session?.workspaceId).toBe('ws-helena')
    expect(router.state.location.pathname).toBe('/budget')

    await menu().getByRole('link', { name: 'Metas' }).click()
    await expect.element(heading('Metas')).toBeInTheDocument()
    await expect
      .element(switcher())
      .toHaveTextContent('Separada · Família Souza Lima')
  })

  test('from the page of a record, changing it goes back to the list', async () => {
    const { router } = renderApp('/cards/card-nubank')
    await switcher().click()
    await page.getByRole('menuitemradio', { name: 'Helena' }).click()
    await expect
      .element(switcher())
      .toHaveTextContent('Separada · Família Souza Lima')
    expect(router.state.location.pathname).toBe('/cards')
  })

  test('a refused change keeps the workspace and says why', async () => {
    worker.use(
      http.patch('/api/session', () =>
        HttpResponse.json(
          { message: 'Workspace não encontrado.' },
          { status: 404 },
        ),
      ),
    )
    renderApp('/overview')
    await switcher().click()
    await page.getByRole('menuitemradio', { name: 'Helena' }).click()
    await expect
      .element(page.getByRole('alert'))
      .toHaveTextContent('Workspace não encontrado.')
    await expect
      .element(switcher())
      .toHaveTextContent('Casa · Família Souza Lima')
  })
})

describe('the bell', () => {
  test('counts the unread ones, and marks all as read', async () => {
    renderApp('/overview')
    await expect
      .element(bell())
      .toHaveAccessibleName('Notificações, 5 não lidas')
    await bell().click()
    await page.getByRole('button', { name: 'Marcar todas como lidas' }).click()
    await expect
      .element(page.getByRole('button', { name: 'Marcar todas como lidas' }))
      .not.toBeInTheDocument()
    await userEvent.keyboard('{Escape}')
    await expect.element(bell()).toHaveAccessibleName('Notificações')
    expect(
      store.notifications.filter(
        ({ personId, read }) => personId === 'helena' && !read,
      ),
    ).toEqual([])
    expect(
      store.notifications.filter(
        ({ personId, read }) => personId === 'caio' && !read,
      ),
    ).toHaveLength(1)
  })

  test('a notification opens its page in its workspace, and is read', async () => {
    const { router } = renderApp('/overview')
    await bell().click()
    await page.getByRole('button', { name: /Mês pronto para fechar/ }).click()
    await expect
      .poll(() => router.state.location.href)
      .toBe('/closing?month=2026-11')
    await expect
      .element(switcher())
      .toHaveTextContent('Separada · Família Souza Lima')
    await expect
      .element(bell())
      .toHaveAccessibleName('Notificações, 4 não lidas')
    await expect.element(page.getByRole('dialog')).not.toBeInTheDocument()
  })
})

describe('the navigation', () => {
  test('the start of the app is the overview', async () => {
    const { router } = renderApp('/')
    await expect.element(heading('Visão geral')).toBeInTheDocument()
    await expect.element(breadcrumb()).toHaveTextContent('Visão geral')
    expect(router.state.location.pathname).toBe('/overview')
  })

  test.each([
    ['Visão geral', '/overview'],
    ['Transações', '/transactions'],
    ['Contas', '/accounts'],
    ['Cartões', '/cards'],
    ['Orçamento', '/budget'],
    ['Metas', '/goals'],
    ['Fechamento do mês', '/closing'],
  ])('the menu item %s leads to its page', async (name, path) => {
    const { router } = renderApp(path === '/goals' ? '/cards' : '/goals')
    await menu().getByRole('link', { name }).click()
    await expect.element(heading(name)).toBeInTheDocument()
    await expect
      .element(menu().getByRole('link', { name }))
      .toHaveAttribute('aria-current', 'page')
    expect(router.state.location.pathname).toBe(path)
  })

  test('the page of a card is under Cartões', async () => {
    renderApp('/cards/card-nubank?invoice=2026-12')
    await expect
      .element(menu().getByRole('link', { name: 'Cartões' }))
      .toHaveAttribute('aria-current', 'page')
    await expect
      .element(breadcrumb().getByRole('link', { name: 'Cartões' }))
      .toBeVisible()
  })

  test('the settings have a menu of their own, and the way back', async () => {
    const { router } = renderApp('/budget')
    await menu().getByRole('link', { name: 'Configurações' }).click()
    await expect.element(heading('Perfil')).toBeInTheDocument()
    expect(router.state.location.pathname).toBe('/settings/profile')
    await expect.element(menu()).not.toBeInTheDocument()

    for (const [name, path] of [
      ['Avisos', '/settings/notifications'],
      ['Workspaces', '/settings/workspaces'],
      ['Membros', '/settings/members'],
      ['Categorias', '/settings/categories'],
      ['Tags', '/settings/tags'],
    ] as const) {
      await settingsMenu().getByRole('link', { name }).click()
      await expect.element(heading(name)).toBeInTheDocument()
      expect(router.state.location.pathname).toBe(path)
    }

    await page.getByRole('link', { name: 'Voltar ao app' }).click()
    await expect.element(heading('Visão geral')).toBeInTheDocument()
    await expect.element(menu()).toBeVisible()
  })

  test('a month that does not exist is dropped from the address', async () => {
    const { router } = renderApp('/budget?month=2026-13')
    await expect.element(heading('Orçamento')).toBeInTheDocument()
    expect(router.state.matches.at(-1)?.search).toEqual({ month: undefined })
  })
})
