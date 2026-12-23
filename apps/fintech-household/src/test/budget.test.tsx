import { http, HttpResponse } from 'msw/http'
import { describe, expect, test } from 'vitest'
import { page } from 'vitest/browser'
import { worker } from '../mocks/browser.ts'
import { store } from '../mocks/store.ts'
import { holdResponse } from './held-response.ts'
import { renderApp } from './render-app.tsx'

const budgetPath = '/api/workspaces/:workspaceId/budget'
const linePath = `${budgetPath}/:month/:categoryId`
const viewer = { personId: 'lucia', workspaceId: 'ws-casa' }

const button = (name: string | RegExp) => page.getByRole('button', { name })
const dialog = () => page.getByRole('dialog')
const confirmation = () => page.getByRole('alertdialog')
const line = (name: string) => page.getByRole('article', { exact: true, name })
const summary = () => page.getByRole('region', { name: 'Resumo do mês' })
const figure = (name: string) => summary().getByRole('group', { name })
const unplanned = () =>
  page.getByRole('region', { name: 'Gastos sem orçamento' })

const linesOf = (month: string) =>
  store.budgetLines.filter(
    (candidate) =>
      candidate.workspaceId === 'ws-casa' && candidate.month === month,
  )

const fillPlanned = async (value: string) => {
  await dialog().getByRole('textbox', { name: 'Valor previsto' }).fill(value)
}

const chooseCategory = async (name: string) => {
  await dialog()
    .getByRole('combobox', { name: /Categoria/ })
    .click()
  await page.getByRole('option', { exact: true, name }).click()
}

const closeDecember = () => {
  const closing = store.closings[0]
  if (!closing) throw new Error('no closing in the records')
  store.closings.push({
    ...closing,
    end: '2026-12-31',
    month: '2026-12',
    start: '2026-12-01',
  })
}

describe('reading the budget', () => {
  test('AC-18: shows the loading state and then the month', async () => {
    const held = holdResponse()
    worker.use(http.get(budgetPath, held.resolver))
    renderApp('/budget')
    await expect
      .element(page.getByRole('status', { name: 'Carregando orçamento' }))
      .toHaveAttribute('aria-busy', 'true')
    held.release()

    await expect
      .element(figure('Despesas previstas'))
      .toHaveTextContent(/R\$\s8\.550,00/)
    await expect
      .element(figure('Despesas realizadas'))
      .toHaveTextContent(/R\$\s6\.488,66/)
    await expect.element(figure('Falta')).toHaveTextContent(/R\$\s2\.061,34/)
    await expect
      .element(figure('Receitas realizadas'))
      .toHaveTextContent(/R\$\s6\.000,00Previsto R\$\s6\.000,00/)
  })

  test('AC-18: offers a retry when it cannot be read', async () => {
    worker.use(
      http.get(budgetPath, () => HttpResponse.json(null, { status: 500 })),
    )
    renderApp('/budget')
    await expect.element(button('Tentar novamente')).toBeVisible()
    worker.resetHandlers()
    await button('Tentar novamente').click()
    await expect.element(line('Mercado')).toBeVisible()
  })

  test('AC-11: a line past the planned amount is over', async () => {
    renderApp('/budget')
    const market = line('Mercado')
    await expect.element(market).toHaveTextContent('Estourado')
    await expect
      .element(market)
      .toHaveTextContent(
        /119%Previsto\s*R\$\s1\.000,00Realizado\s*R\$\s1\.191,45.*Passou\s*R\$\s191,45/,
      )
    await expect
      .element(market.getByRole('meter', { name: 'Orçamento de Mercado' }))
      .toHaveAttribute('aria-valuenow', '100000')
  })

  test('AC-11: a line from 80% on warns', async () => {
    renderApp('/budget')
    const leisure = line('Lazer')
    await expect.element(leisure).toHaveTextContent('Perto do limite')
    await expect
      .element(leisure)
      .toHaveTextContent(/87%.*Realizado\s*R\$\s348,40.*Falta\s*R\$\s51,60/)
  })

  test('AC-11: the subcategories count in their parent', async () => {
    renderApp('/budget')
    const housing = line('Moradia')
    await expect.element(housing).toHaveTextContent('Dentro do previsto')
    await expect
      .element(housing)
      .toHaveTextContent(/Realizado\s*R\$\s2\.150,00/)
  })

  test('AC-11: invoice payments and transfers are not spending', async () => {
    store.transactions = store.transactions.map((transaction) =>
      transaction.workspaceId === 'ws-casa' &&
      transaction.date.startsWith('2026-12') &&
      (transaction.kind === 'invoice_payment' ||
        transaction.kind === 'transfer')
        ? { ...transaction, categoryId: 'cat-market' }
        : transaction,
    )
    renderApp('/budget')
    await expect
      .element(line('Mercado'))
      .toHaveTextContent(/Realizado\s*R\$\s1\.191,45/)
    await expect
      .element(figure('Despesas realizadas'))
      .toHaveTextContent(/R\$\s6\.488,66/)
  })

  test('tells what is still expected in the month', async () => {
    renderApp('/budget')
    await expect
      .element(line('Contas da casa'))
      .toHaveTextContent(/\+ R\$\s399,20 previstos/)
    await expect.element(line('Mercado')).not.toHaveTextContent('previstos')
  })

  test('puts the worst expenses first and the incomes after', async () => {
    renderApp('/budget')
    await expect.element(line('Mercado')).toBeVisible()
    const names = page
      .getByRole('heading', { level: 3 })
      .elements()
      .map((heading) => heading.textContent)
    expect(names.slice(0, 2)).toEqual(['Mercado', 'Lazer'])
    expect(names.at(-1)).toBe('Contribuições')
    await expect.element(line('Contribuições')).toHaveTextContent('Recebido')
  })

  test('a line of a subcategory does not add to the planned total twice', async () => {
    store.budgetLines.push({
      categoryId: 'cat-rent',
      month: '2026-12',
      plannedCents: 180_000,
      workspaceId: 'ws-casa',
    })
    renderApp('/budget')
    await expect
      .element(line('Moradia / Aluguel'))
      .toHaveTextContent(/Realizado\s*R\$\s1\.800,00/)
    await expect
      .element(figure('Despesas previstas'))
      .toHaveTextContent(/R\$\s8\.550,00/)
  })

  test('the actual amount leads to the transactions of the month', async () => {
    const { router } = renderApp('/budget?month=2026-11')
    await line('Mercado')
      .getByRole('link', { name: /ver transações do mês/ })
      .click()
    await expect
      .poll(() => router.state.location.href)
      .toBe('/transactions?month=2026-11')
  })

  test('lists the expenses with no line, the uncategorized ones too', async () => {
    renderApp('/budget?month=2026-11')
    await expect
      .element(unplanned())
      .toHaveTextContent(/Sem categoria\s*R\$\s120,00/)
    await expect.element(button(/^Planejar Sem/)).not.toBeInTheDocument()
  })

  test('moves between months', async () => {
    const { router } = renderApp('/budget')
    await button('Mês anterior').click()
    await expect.element(line('Eletrodomésticos')).toBeVisible()
    expect(router.state.location.search).toEqual({ month: '2026-11' })
  })
})

describe('writing the budget', () => {
  test('edits the planned amount of a line', async () => {
    renderApp('/budget')
    await button('Editar Mercado').click()
    await fillPlanned('1500')
    await dialog().getByRole('button', { name: 'Salvar' }).click()
    await expect
      .element(line('Mercado'))
      .toHaveTextContent('Dentro do previsto')
    await expect
      .element(line('Mercado'))
      .toHaveTextContent(/Previsto\s*R\$\s1\.500,00/)
  })

  test('a planned amount of zero keeps the line', async () => {
    renderApp('/budget')
    await button('Editar Presentes').click()
    await fillPlanned('0')
    await dialog().getByRole('button', { name: 'Salvar' }).click()
    await expect.element(line('Presentes')).toHaveTextContent('Estourado')
    await expect
      .element(line('Presentes'))
      .toHaveTextContent(/Previsto\s*R\$\s0,00/)
  })

  test('removes a line after a confirmation, and lists what it spent', async () => {
    renderApp('/budget')
    await button('Remover Lazer').click()
    await confirmation().getByRole('button', { name: 'Remover' }).click()
    await expect.element(line('Lazer')).not.toBeInTheDocument()
    await expect.element(unplanned()).toHaveTextContent(/Lazer\s*R\$\s348,40/)
  })

  test('plans a category from the spending that had no line', async () => {
    store.budgetLines = store.budgetLines.filter(
      ({ categoryId }) => categoryId !== 'cat-leisure',
    )
    renderApp('/budget')
    await button('Planejar Lazer').click()
    await fillPlanned('500')
    await dialog().getByRole('button', { name: 'Planejar' }).click()
    await expect
      .element(line('Lazer'))
      .toHaveTextContent(/Previsto\s*R\$\s500,00/)
    await expect.element(unplanned()).not.toBeInTheDocument()
  })

  test('adds a line for a subcategory that has none', async () => {
    renderApp('/budget')
    await button('Planejar uma categoria').click()
    await dialog()
      .getByRole('combobox', { name: /Categoria/ })
      .click()
    await expect
      .element(page.getByRole('option', { exact: true, name: 'Mercado' }))
      .not.toBeInTheDocument()
    await page
      .getByRole('option', { exact: true, name: 'Moradia / Aluguel' })
      .click()
    await fillPlanned('1800')
    await dialog().getByRole('button', { name: 'Planejar' }).click()
    await expect.element(line('Moradia / Aluguel')).toHaveTextContent(/100%/)
  })

  test('copies the month before into an empty month', async () => {
    renderApp('/budget?month=2027-01')
    await expect
      .element(page.getByText('Nenhum orçamento em janeiro de 2027'))
      .toBeVisible()
    await button('Copiar do mês anterior').click()
    await expect
      .element(line('Mercado'))
      .toHaveTextContent(/Previsto\s*R\$\s1\.000,00/)
    expect(linesOf('2027-01')).toHaveLength(linesOf('2026-12').length)
  })

  test('copying never overwrites a line that exists', async () => {
    store.budgetLines.push({
      categoryId: 'cat-market',
      month: '2027-01',
      plannedCents: 1000,
      workspaceId: 'ws-casa',
    })
    renderApp('/budget?month=2027-01')
    await expect.element(line('Mercado')).toBeVisible()
    const response = await fetch(
      '/api/workspaces/ws-casa/budget/2027-01/copy',
      {
        method: 'POST',
      },
    )
    expect(response.status).toBe(201)
    expect(
      linesOf('2027-01').filter(
        ({ categoryId }) => categoryId === 'cat-market',
      ),
    ).toEqual([expect.objectContaining({ plannedCents: 1000 })])
    expect(linesOf('2027-01')).toHaveLength(linesOf('2026-12').length)
  })

  test('a month with nothing before offers only to plan a category', async () => {
    renderApp('/budget?month=2026-07')
    await expect
      .element(button('Copiar do mês anterior'))
      .not.toBeInTheDocument()
    await button('Planejar uma categoria').click()
    await chooseCategory('Mercado')
    await fillPlanned('900')
    await dialog().getByRole('button', { name: 'Planejar' }).click()
    await expect.element(line('Mercado')).toBeVisible()
  })

  test('a closed month shows no write button', async () => {
    renderApp('/budget?month=2026-10')
    await expect
      .element(page.getByText('Mês fechado: o orçamento não muda.'))
      .toBeVisible()
    await expect.element(line('Mercado')).toBeVisible()
    await expect
      .element(button(/^(Editar|Remover|Planejar)/))
      .not.toBeInTheDocument()
  })

  test.each([
    ['PUT', '/cat-market'],
    ['DELETE', '/cat-market'],
    ['POST', '/copy'],
  ])('the server refuses a %s in a closed month', async (method, suffix) => {
    renderApp('/budget?month=2026-10')
    await expect.element(line('Mercado')).toBeVisible()
    const response = await fetch(
      `/api/workspaces/ws-casa/budget/2026-10${suffix}`,
      {
        body: method === 'PUT' ? '{"plannedCents":1}' : undefined,
        method,
      },
    )
    expect(response.status).toBe(409)
    await expect
      .element(page.getByText('Mês fechado: o orçamento não muda.'))
      .toBeVisible()
  })

  test('shows the refusal when the month was closed meanwhile', async () => {
    renderApp('/budget')
    await button('Editar Mercado').click()
    closeDecember()
    await dialog().getByRole('button', { name: 'Salvar' }).click()
    await expect
      .element(dialog().getByRole('alert'))
      .toHaveTextContent('Dezembro de 2026 está fechado.')
  })

  test('shows the refusal of a removal next to it', async () => {
    worker.use(
      http.delete(linePath, () =>
        HttpResponse.json(
          { message: 'Dezembro de 2026 está fechado.' },
          { status: 409 },
        ),
      ),
    )
    renderApp('/budget')
    await button('Remover Lazer').click()
    await confirmation().getByRole('button', { name: 'Remover' }).click()
    await expect
      .element(confirmation().getByRole('alert'))
      .toHaveTextContent('Dezembro de 2026 está fechado.')
  })

  test('AC-2: a viewer has no write button and is refused', async () => {
    renderApp('/budget', { session: viewer })
    await expect.element(line('Mercado')).toBeVisible()
    await expect
      .element(button(/^(Editar|Remover|Planejar)/))
      .not.toBeInTheDocument()
    const response = await fetch(
      '/api/workspaces/ws-casa/budget/2026-12/cat-market',
      { body: '{"plannedCents":1}', method: 'PUT' },
    )
    expect(response.status).toBe(403)
  })
})
