import { http, HttpResponse } from 'msw/http'
import { describe, expect, test } from 'vitest'
import { page } from 'vitest/browser'
import { accountBalances } from '../domain/balances.ts'
import { monthSummary } from '../domain/closing.ts'
import { formatCents } from '../domain/format.ts'
import { currentInvoiceOf, invoicesOf } from '../domain/invoices.ts'
import { financialMonth } from '../domain/months.ts'
import { worker } from '../mocks/browser.ts'
import { store } from '../mocks/store.ts'
import { holdResponse } from './held-response.ts'
import { renderApp } from './render-app.tsx'

const path = '/api/workspaces/:workspaceId/overview'
const viewer = { personId: 'lucia', workspaceId: 'ws-casa' }

const region = (name: string) => page.getByRole('region', { name })
const link = (name: string | RegExp) => page.getByRole('link', { name })
const money = (cents: number) =>
  new RegExp(formatCents(cents).replace('$', '\\$').replace(/\s/g, '\\s'))

const own = <T extends { workspaceId: string }>(records: T[]) =>
  records.filter(({ workspaceId }) => workspaceId === 'ws-casa')

const total = (values: number[]) =>
  values.reduce((sum, value) => sum + value, 0)

const emptyWorkspace = () => {
  store.accounts = store.accounts.filter(
    ({ workspaceId }) => workspaceId !== 'ws-casa',
  )
  store.cards = store.cards.filter(
    ({ workspaceId }) => workspaceId !== 'ws-casa',
  )
  store.transactions = store.transactions.filter(
    ({ workspaceId }) => workspaceId !== 'ws-casa',
  )
}

describe('the overview', () => {
  test('shows the loading state and then the three figures of the domain', async () => {
    const held = holdResponse()
    worker.use(http.get(path, held.resolver))
    renderApp('/overview')
    await expect
      .element(page.getByRole('status', { name: 'Carregando visão geral' }))
      .toHaveAttribute('aria-busy', 'true')
    held.release()

    const month = financialMonth('2026-12', 1)
    const transactions = own(store.transactions)
    const balances = accountBalances({
      accounts: own(store.accounts),
      cards: own(store.cards),
      financialMonth: month,
      today: '2026-12-23',
      transactions,
    })
    const saved = region('Saldo total')
    await expect
      .element(saved)
      .toHaveTextContent(
        money(total(balances.map(({ balanceCents }) => balanceCents))),
      )
    await expect
      .element(saved)
      .toHaveTextContent(
        money(
          total(
            balances.map(({ expectedBalanceCents }) => expectedBalanceCents),
          ),
        ),
      )
    const open = total(
      own(store.cards).map(
        (card) =>
          currentInvoiceOf(invoicesOf(card, transactions, '2026-12-23'))
            .remainingCents,
      ),
    )
    const invoices = region('Fatura aberta dos cartões')
    await expect.element(invoices).toHaveTextContent(money(open))
    await expect
      .element(invoices)
      .toHaveTextContent(/Mais R\$\s1\.238,88 fechado, a pagar até 25 de dez\./)
    await expect
      .element(region('Gasto do mês'))
      .toHaveTextContent(money(monthSummary(transactions, month).expenseCents))
  })

  test('offers a retry when it cannot be read', async () => {
    worker.use(http.get(path, () => HttpResponse.json(null, { status: 500 })))
    renderApp('/overview')
    await expect
      .element(page.getByRole('button', { name: 'Tentar novamente' }))
      .toBeVisible()
    worker.resetHandlers()
    await page.getByRole('button', { name: 'Tentar novamente' }).click()
    await expect.element(region('Saldo total')).toBeVisible()
  })

  test('changes the spending with the month', async () => {
    const { router } = renderApp('/overview')
    await page.getByRole('button', { name: 'Mês anterior' }).click()
    const spent = monthSummary(
      own(store.transactions),
      financialMonth('2026-11', 1),
    ).expenseCents
    await expect.element(region('Gasto do mês')).toHaveTextContent(money(spent))
    expect(router.state.location.search).toEqual({ month: '2026-11' })
  })

  test('leads from an account to its page', async () => {
    const { router } = renderApp('/overview')
    await region('Saldo por conta')
      .getByRole('link', { name: 'Poupança da casa' })
      .click()
    await expect
      .poll(() => router.state.location.pathname)
      .toBe('/accounts/acc-savings')
  })

  test('shows each card and leads to the invoice that waits', async () => {
    const { router } = renderApp('/overview')
    const cards = region('Fatura atual por cartão')
    await expect.element(cards).toHaveTextContent('Fecha em 18 de jan.')
    await cards.getByRole('link', { name: /aguarda pagamento até 25/ }).click()
    await expect
      .poll(() => router.state.location.href)
      .toBe('/cards/card-nubank?invoice=2026-12')
  })

  test('lists at most five budget lines, the worst first, with their state in words', async () => {
    renderApp('/overview')
    const budget = region('Orçamento')
    await expect.element(budget.getByRole('listitem').first()).toBeVisible()
    expect(budget.getByRole('listitem').elements()).toHaveLength(5)
    await expect.element(budget).toHaveTextContent('· Estourado')
    await expect.element(budget).toHaveTextContent('· Perto do limite')
    await expect
      .element(budget.getByRole('link', { name: 'Ver orçamento' }))
      .toHaveAttribute('href', '/budget?month=2026-12')
  })

  test('lists what is overdue first and names it so', async () => {
    renderApp('/overview')
    const dues = region('Próximos vencimentos').getByRole('listitem')
    await expect.element(dues.first()).toHaveTextContent('Conta de água')
    await expect.element(dues.first()).toHaveTextContent('Atrasado')
    await expect.element(dues.nth(1)).toHaveTextContent('Fatura Nubank da casa')
    await expect.element(dues.nth(1)).not.toHaveTextContent('Atrasado')
    await expect.element(dues.nth(2)).toHaveTextContent('Conta de luz')
  })

  test('shows the progress of the goals not reached yet', async () => {
    renderApp('/overview')
    const goals = region('Metas')
    await expect.element(goals).toHaveTextContent('Viagem para Salvador')
    await expect
      .element(
        goals.getByRole('meter', {
          name: 'Progresso da meta Reserva de emergência',
        }),
      )
      .toHaveAttribute('aria-valuenow', '600000')
    await expect.element(goals).not.toHaveTextContent('Máquina de lavar')
  })

  test('calls for the closing of the month before, with what is missing', async () => {
    const { router } = renderApp('/overview')
    await expect
      .element(page.getByText('Novembro de 2026 ainda não foi fechado'))
      .toBeVisible()
    await expect
      .element(page.getByText('Falta: 1 transação sem categoria.'))
      .toBeVisible()
    await link('Ver fechamento').click()
    await expect
      .poll(() => router.state.location.href)
      .toBe('/closing?month=2026-11')
  })

  test('gives the first steps to a workspace with nothing yet', async () => {
    emptyWorkspace()
    const { router } = renderApp('/overview')
    await expect.element(region('Primeiros passos')).toBeVisible()
    await expect.element(link('Registrar o primeiro lançamento')).toBeVisible()
    await expect.element(link('Planejar o orçamento')).toBeVisible()
    await link('Adicionar uma conta').click()
    await expect.poll(() => router.state.location.pathname).toBe('/accounts')
  })

  test('gives a viewer of an empty workspace no step to take', async () => {
    emptyWorkspace()
    renderApp('/overview', { session: viewer })
    await expect.element(region('Primeiros passos')).toBeVisible()
    await expect.element(link('Adicionar uma conta')).not.toBeInTheDocument()
  })
})
