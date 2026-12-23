import { http, HttpResponse } from 'msw/http'
import { describe, expect, test } from 'vitest'
import { page } from 'vitest/browser'
import { worker } from '../mocks/browser.ts'
import { type StoredSession, store } from '../mocks/store.ts'
import { holdResponse } from './held-response.ts'
import { renderApp } from './render-app.tsx'

const lucia: StoredSession = { personId: 'lucia', workspaceId: 'ws-casa' }

const main = () => page.getByRole('main')
const button = (name: string) =>
  main().getByRole('button', { exact: true, name })
const day = (name: string) => main().getByRole('region', { exact: true, name })
const unread = (personId: string) =>
  store.notifications.filter(
    (notification) => notification.personId === personId && !notification.read,
  )

describe('the page of notifications', () => {
  test('groups them by day, newest first', async () => {
    renderApp('/notifications')
    await expect
      .element(day('Hoje'))
      .toHaveTextContent('Fatura perto do vencimento')
    await expect.element(day('21 de dez.')).toHaveTextContent('Conta a pagar')
    await expect.element(day('2 de set.')).toHaveTextContent('Convite aceito')
  })

  test('names yesterday', async () => {
    const [first] = store.notifications
    if (first) first.createdAt = '2026-12-22T15:00:00.000Z'
    renderApp('/notifications')
    await expect
      .element(day('Ontem'))
      .toHaveTextContent('Fatura perto do vencimento')
  })

  test('marks one as read', async () => {
    renderApp('/notifications')
    await button('Marcar como lida: Conta a pagar').click()
    await expect
      .element(button('Marcar como lida: Conta a pagar'))
      .not.toBeInTheDocument()
    expect(unread('helena').map(({ id }) => id)).not.toContain(
      'notice-bill-due',
    )
    expect(unread('helena')).toHaveLength(4)
  })

  test('the filter keeps only the unread, and marking all empties it', async () => {
    renderApp('/notifications')
    await expect.element(main().getByText('Meta alcançada')).toBeVisible()
    await page.getByRole('tab', { name: 'Não lidas' }).click()
    await expect
      .element(main().getByText('Meta alcançada'))
      .not.toBeInTheDocument()
    await button('Marcar todas como lidas').click()
    await expect
      .element(main().getByText('Nenhuma notificação não lida'))
      .toBeVisible()
    expect(unread('helena')).toEqual([])
    expect(unread('caio')).toHaveLength(1)
  })

  test('opens the page of a notification in its workspace and reads it', async () => {
    const { router } = renderApp('/notifications')
    await button('Abrir: Mês pronto para fechar').click()
    await expect
      .poll(() => router.state.location.href)
      .toBe('/closing?month=2026-11')
    expect(store.session?.workspaceId).toBe('ws-helena')
    await expect
      .poll(() => unread('helena').map(({ id }) => id))
      .not.toContain('notice-month-ready')
  })

  test('shows loading, then the list', async () => {
    const held = holdResponse()
    worker.use(http.get('/api/notifications', held.resolver))
    renderApp('/notifications')
    await expect
      .element(page.getByRole('status', { name: 'Carregando notificações' }))
      .toBeInTheDocument()
    held.release()
    await expect.element(day('Hoje')).toBeVisible()
  })

  test('retries after a failed load', async () => {
    worker.use(
      http.get('/api/notifications', () =>
        HttpResponse.json(null, { status: 500 }),
      ),
    )
    renderApp('/notifications')
    await expect
      .element(main().getByText('Não foi possível carregar as notificações'), {
        timeout: 15_000,
      })
      .toBeVisible()
    worker.resetHandlers()
    await button('Tentar novamente').click()
    await expect.element(day('Hoje')).toBeVisible()
  })

  test('says when nothing arrived', async () => {
    store.notifications = []
    renderApp('/notifications')
    await expect
      .element(main().getByText('Nenhuma notificação ainda'))
      .toBeVisible()
  })

  test('a refused mark says why', async () => {
    worker.use(
      http.patch('/api/notifications/:id', () =>
        HttpResponse.json(
          { message: 'Notificação não encontrada.' },
          { status: 404 },
        ),
      ),
    )
    renderApp('/notifications')
    await button('Marcar como lida: Conta a pagar').click()
    await expect
      .element(main().getByRole('alert'))
      .toHaveTextContent('Notificação não encontrada.')
  })

  test('a viewer marks their own notifications', async () => {
    const [first] = store.notifications
    if (first)
      store.notifications.push({ ...first, id: 'x', personId: 'lucia' })
    renderApp('/notifications', { session: lucia })
    await button('Marcar como lida: Fatura perto do vencimento').click()
    await expect.poll(() => unread('lucia')).toEqual([])
  })

  test('AC-17: an expense that takes a line past its limit shows up here', async () => {
    store.notifications = []
    const planned = store.budgetLines.find(
      ({ categoryId, month }) =>
        categoryId === 'cat-leisure' && month === '2026-12',
    )?.plannedCents
    await fetch('/api/workspaces/ws-casa/entries', {
      body: JSON.stringify({
        accountId: store.accounts.find(
          ({ workspaceId }) => workspaceId === 'ws-casa',
        )?.id,
        amountCents: planned,
        cardId: null,
        categoryId: 'cat-leisure',
        date: '2026-12-23',
        kind: 'expense',
        notes: '',
        paidById: null,
        repeat: { type: 'once' },
        status: 'settled',
        tagIds: [],
        title: 'Show',
      }),
      headers: { 'content-type': 'application/json' },
      method: 'POST',
    })
    renderApp('/notifications')
    await expect.element(main().getByText('Orçamento estourado')).toBeVisible()
  })
})
