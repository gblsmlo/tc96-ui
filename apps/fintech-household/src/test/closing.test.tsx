import { http, HttpResponse } from 'msw/http'
import { describe, expect, test } from 'vitest'
import { page } from 'vitest/browser'
import { monthSummary } from '../domain/closing.ts'
import { formatCents } from '../domain/format.ts'
import { financialMonth } from '../domain/months.ts'
import { worker } from '../mocks/browser.ts'
import { store } from '../mocks/store.ts'
import { holdResponse } from './held-response.ts'
import { renderApp, unmountApp } from './render-app.tsx'

const listPath = '/api/workspaces/:workspaceId/closings'
const monthPath = '/api/workspaces/:workspaceId/closings/:month'
const november = '/closing?month=2026-11'
const caio = { personId: 'caio', workspaceId: 'ws-casa' }
const viewer = { personId: 'lucia', workspaceId: 'ws-casa' }

const button = (name: string | RegExp) =>
  page.getByRole('button', { exact: true, name })
const region = (name: string) => page.getByRole('region', { name })
const checklist = () => page.getByRole('list', { name: 'Conferência do mês' })
const confirmation = () => page.getByRole('alertdialog')
const money = (cents: number) =>
  new RegExp(formatCents(cents).replace('$', '\\$').replace(/\s/g, '\\s'))

const categorize = () => {
  store.transactions = store.transactions.map((transaction) =>
    transaction.id === 'casa-pix-marcos'
      ? { ...transaction, categoryId: 'cat-market' }
      : transaction,
  )
}

const summaryOfNovember = () =>
  monthSummary(
    store.transactions.filter(({ workspaceId }) => workspaceId === 'ws-casa'),
    financialMonth('2026-11', 1),
  )

const closingOf = (month: string) =>
  store.closings.find(
    (closing) => closing.month === month && closing.workspaceId === 'ws-casa',
  )

const contributionsOf = (month: string) =>
  store.goals.flatMap(({ contributions, id }) =>
    contributions
      .filter(({ fromClosingMonth }) => fromClosingMonth === month)
      .map((contribution) => ({ ...contribution, goalId: id })),
  )

const closeNovember = async () => {
  await button('Fechar mês').click()
  await confirmation().getByRole('button', { name: 'Fechar mês' }).click()
  await expect.element(region('Mês fechado')).toBeVisible()
}

const status = async (path: string, method: 'DELETE' | 'POST') => {
  const response = await fetch(`/api/workspaces/ws-casa/${path}`, {
    body: JSON.stringify({ destination: { type: 'keep' } }),
    method,
  })
  return response.status
}

describe('the month to close', () => {
  test('shows the loading state and opens the oldest month still open', async () => {
    const held = holdResponse()
    worker.use(http.get(listPath, held.resolver))
    renderApp('/closing')
    await expect
      .element(page.getByRole('status', { name: 'Carregando fechamento' }))
      .toHaveAttribute('aria-busy', 'true')
    held.release()

    await expect
      .element(page.getByRole('group', { name: 'Mês' }))
      .toHaveTextContent('Novembro de 2026')
  })

  test('offers a retry when it cannot be read', async () => {
    worker.use(
      http.get(monthPath, () => HttpResponse.json(null, { status: 500 })),
    )
    renderApp('/closing')
    await expect.element(button('Tentar novamente')).toBeVisible()
    worker.resetHandlers()
    await button('Tentar novamente').click()
    await expect.element(checklist()).toBeVisible()
  })

  test('leads to the transactions when there is nothing to close', async () => {
    store.transactions = []
    store.closings = []
    const { router } = renderApp('/closing')
    await page.getByRole('link', { name: 'Ir para transações' }).click()
    await expect
      .poll(() => router.state.location.pathname)
      .toBe('/transactions')
  })

  test('AC-13: November waits only for the transaction without category', async () => {
    renderApp(november)
    await expect
      .element(checklist())
      .toHaveTextContent('1 transação sem categoriaPendente')
    await expect.element(checklist()).toHaveTextContent('O mês terminouFeito')
    await expect
      .element(checklist())
      .toHaveTextContent('Nada ainda previstoFeito')
    await expect
      .element(checklist())
      .toHaveTextContent('Faturas do mês pagasFeito')
    await expect.element(button('Fechar mês')).toBeDisabled()
    await expect
      .element(page.getByText('Resolva as pendências para fechar o mês.'))
      .toBeVisible()

    unmountApp()
    categorize()
    renderApp(november)
    await expect
      .element(checklist())
      .toHaveTextContent('Tudo categorizadoFeito')
    await expect.element(button('Fechar mês')).toBeEnabled()
  })

  test('AC-13: each pending item leads to where it is solved', async () => {
    store.transactions = store.transactions.filter(
      ({ id }) => id !== 'payment-card-nubank-2026-11',
    )
    const { router } = renderApp(november)
    await page.getByRole('link', { name: 'Pagar fatura' }).click()
    await expect
      .poll(() => router.state.location.href)
      .toBe('/cards/card-nubank?invoice=2026-11')

    await router.navigate({ search: { month: '2026-11' }, to: '/closing' })
    await page.getByRole('link', { name: 'Ver transações' }).click()
    await expect
      .poll(() => router.state.location.href)
      .toBe('/transactions?month=2026-11')
  })

  test('AC-13: a month that has not ended says until when it runs', async () => {
    renderApp('/closing?month=2026-12')
    await expect
      .element(checklist())
      .toHaveTextContent('O mês termina em 31/12/2026Pendente')
    await expect
      .element(
        page.getByText('O mês só pode ser fechado depois de 31/12/2026.'),
      )
      .toBeVisible()
  })

  test('a month waits for the ones before it', async () => {
    renderApp('/closing?month=2026-12')
    await expect
      .element(checklist())
      .toHaveTextContent('Novembro de 2026 ainda está aberto')
    await page.getByRole('link', { name: 'Fechar novembro de 2026' }).click()
    await expect
      .element(checklist())
      .toHaveTextContent('1 transação sem categoria')
  })

  test('summarizes the month with its largest expenses', async () => {
    renderApp(november)
    const { expenseCents, incomeCents, surplusCents } = summaryOfNovember()
    const summary = region('Resumo do mês')
    await expect.element(summary).toHaveTextContent(money(incomeCents))
    await expect.element(summary).toHaveTextContent(money(expenseCents))
    await expect.element(summary).toHaveTextContent(money(surplusCents))
    await expect
      .element(summary.getByRole('list', { name: 'Maiores despesas' }))
      .toHaveTextContent(/Moradia\s*R\$\s2\.150,00 de R\$\s2\.800,00/)
  })

  test('AC-15: divides what each person paid by income, to the cent', async () => {
    renderApp(november)
    const settlement = region('Acerto')
    await expect
      .element(settlement)
      .toHaveTextContent(/Helena paga R\$\s48,25 a Caio/)
    await expect
      .element(settlement)
      .toHaveTextContent(
        /Pagou R\$\s252,25 · Parte R\$\s300,50 · Tem a pagar R\$\s48,25/,
      )
    await expect
      .element(settlement)
      .toHaveTextContent(
        /Pagou R\$\s198,50 · Parte R\$\s150,25 · Tem a receber R\$\s48,25/,
      )
    await expect
      .element(settlement)
      .toHaveTextContent('Divisão: Proporcional à renda.')
    await expect
      .element(settlement)
      .toHaveTextContent('dinheiro conjunto fica de fora')
  })

  test('says when there is nothing to settle', async () => {
    store.transactions = store.transactions.filter(
      ({ paidById }) => paidById === null,
    )
    renderApp(november)
    await expect
      .element(region('Acerto'))
      .toHaveTextContent('Ninguém precisa acertar nada neste mês.')
  })

  test('has no settlement outside the home', async () => {
    renderApp('/closing?month=2026-11', {
      session: { personId: 'helena', workspaceId: 'ws-helena' },
    })
    await expect.element(region('Resumo do mês')).toBeVisible()
    await expect.element(region('Acerto')).not.toBeInTheDocument()
  })
})

describe('closing and reopening', () => {
  test('closes the month and leaves the surplus in the accounts', async () => {
    categorize()
    renderApp(november)
    await button('Fechar mês').click()
    await expect
      .element(confirmation())
      .toHaveTextContent('de 01/11/2026 a 30/11/2026')
    await confirmation().getByRole('button', { name: 'Fechar mês' }).click()

    await expect
      .element(region('Mês fechado'))
      .toHaveTextContent(/Fechado por Helena Souza em 23\/12\/2026/)
    await expect
      .element(page.getByRole('list', { name: 'Meses fechados' }))
      .toHaveTextContent('Novembro de 2026')
    expect(closingOf('2026-11')).toMatchObject({
      destination: { type: 'keep' },
      end: '2026-11-30',
      start: '2026-11-01',
      summary: summaryOfNovember(),
    })
    expect(contributionsOf('2026-11')).toEqual([])
  })

  test('keeps the surplus in a goal and tells when it is reached', async () => {
    categorize()
    store.goals = store.goals.map((goal) =>
      goal.id === 'goal-reserve' ? { ...goal, targetCents: 600_001 } : goal,
    )
    renderApp(november)
    await page.getByRole('radio', { name: 'Guardar em uma meta' }).click()
    await page.getByRole('combobox', { name: 'Meta' }).click()
    await page.getByRole('option', { name: 'Reserva de emergência' }).click()
    await page.getByRole('combobox', { name: 'Conta que guarda' }).click()
    await page.getByRole('option', { name: 'Poupança da casa' }).click()
    await closeNovember()

    await expect
      .element(region('Mês fechado'))
      .toHaveTextContent('guardada na meta Reserva de emergência')
    expect(contributionsOf('2026-11')).toMatchObject([
      {
        accountId: 'acc-savings',
        amountCents: summaryOfNovember().surplusCents,
        goalId: 'goal-reserve',
      },
    ])
    expect(store.notifications[0]).toMatchObject({ event: 'goal_reached' })
  })

  test('shows the refusal of the server in the confirmation', async () => {
    categorize()
    worker.use(
      http.post(monthPath, () =>
        HttpResponse.json(
          { message: 'Este mês ainda tem pendências.' },
          { status: 409 },
        ),
      ),
    )
    renderApp(november)
    await button('Fechar mês').click()
    await confirmation().getByRole('button', { name: 'Fechar mês' }).click()
    await expect
      .element(confirmation().getByRole('alert'))
      .toHaveTextContent('Este mês ainda tem pendências.')
  })

  test('the server refuses a month with something pending', async () => {
    renderApp(november)
    await expect.element(checklist()).toBeVisible()
    expect(await status('closings/2026-11', 'POST')).toBe(409)
    expect(closingOf('2026-11')).toBeUndefined()
  })

  test('AC-14: a closed month refuses to change its transactions', async () => {
    categorize()
    renderApp(november)
    await closeNovember()
    expect(await status('transactions/casa-pix-marcos', 'DELETE')).toBe(409)
    expect(store.transactions.some(({ id }) => id === 'casa-pix-marcos')).toBe(
      true,
    )
  })

  test('AC-2: a member closes a month and cannot reopen it', async () => {
    categorize()
    renderApp(november, { session: caio })
    await closeNovember()
    expect(closingOf('2026-11')?.closedById).toBe('caio')
    await expect.element(button('Reabrir mês')).not.toBeInTheDocument()
    expect(await status('closings/2026-11', 'DELETE')).toBe(403)
  })

  test('AC-2: a viewer neither closes nor reopens', async () => {
    categorize()
    renderApp(november, { session: viewer })
    await expect.element(checklist()).toBeVisible()
    await expect.element(button('Fechar mês')).not.toBeInTheDocument()
    expect(await status('closings/2026-11', 'POST')).toBe(403)
    expect(await status('closings/2026-10', 'DELETE')).toBe(403)
  })

  test('the owner reopens the latest month, which removes its contribution', async () => {
    renderApp('/closing?month=2026-10')
    await expect
      .element(region('Mês fechado'))
      .toHaveTextContent('guardada na meta Viagem para Salvador')
    expect(contributionsOf('2026-10')).toHaveLength(1)
    await button('Reabrir mês').click()
    await confirmation().getByRole('button', { name: 'Reabrir mês' }).click()

    await expect.element(checklist()).toBeVisible()
    expect(closingOf('2026-10')).toBeUndefined()
    expect(contributionsOf('2026-10')).toEqual([])
  })

  test('only the latest closed month can be reopened', async () => {
    renderApp('/closing?month=2026-09')
    await expect
      .element(region('Mês fechado'))
      .toHaveTextContent('Só o último mês fechado pode ser reaberto.')
    await expect.element(button('Reabrir mês')).not.toBeInTheDocument()
    expect(await status('closings/2026-09', 'DELETE')).toBe(409)
    expect(closingOf('2026-09')).toBeDefined()
  })
})
