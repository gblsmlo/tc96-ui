import { http, HttpResponse } from 'msw/http'
import { describe, expect, test } from 'vitest'
import { page, userEvent } from 'vitest/browser'
import { financialMonth } from '../domain/months.ts'
import { monthSummary } from '../domain/closing.ts'
import { worker } from '../mocks/browser.ts'
import { store } from '../mocks/store.ts'
import { holdResponse } from './held-response.ts'
import { renderApp } from './render-app.tsx'

const listPath = '/api/workspaces/:workspaceId/cards'
const cardPath = '/api/workspaces/:workspaceId/cards/:cardId'
const viewer = { personId: 'lucia', workspaceId: 'ws-casa' }

const button = (name: string | RegExp) => page.getByRole('button', { name })
const dialog = () => page.getByRole('dialog')
const tile = (name: string) => page.getByRole('article', { name })
const invoice = (month: string) =>
  page.getByRole('region', { name: `Fatura de ${month} de 2026` })
const payments = () => page.getByRole('region', { name: 'Pagamentos' })
const purchases = () => page.getByRole('region', { name: 'Compras' })
const failure = () => HttpResponse.json(null, { status: 500 })

const openPayment = async () => {
  await button('Pagar fatura').click()
  await expect.element(dialog()).toBeVisible()
}

const pay = async (amount?: string) => {
  await openPayment()
  if (amount)
    await dialog().getByRole('textbox', { name: 'Valor' }).fill(amount)
  await dialog().getByRole('button', { name: 'Pagar' }).click()
}

const decemberExpenses = () =>
  monthSummary(
    store.transactions.filter(({ workspaceId }) => workspaceId === 'ws-casa'),
    financialMonth('2026-12', 1),
  ).expenseCents

const paymentsOfDecember = () =>
  store.transactions.filter(
    ({ cardId, invoiceMonth, kind }) =>
      cardId === 'card-nubank' &&
      kind === 'invoice_payment' &&
      invoiceMonth === '2026-12',
  )

describe('the list of cards', () => {
  test('shows the loading state and then each card with what needs action', async () => {
    const held = holdResponse()
    worker.use(http.get(listPath, held.resolver))
    renderApp('/cards')
    await expect
      .element(page.getByRole('status', { name: 'Carregando cartões' }))
      .toHaveAttribute('aria-busy', 'true')
    held.release()

    const nubank = tile('Nubank da casa')
    await expect.element(nubank).toHaveTextContent('Mastercard · final 4417')
    await expect
      .element(nubank)
      .toHaveTextContent(
        /A pagar da fatura de dezembro de 2026R\$\s1\.238,88Vence em 25 de dez\./,
      )
    await expect
      .element(nubank)
      .toHaveTextContent(/Fatura abertaR\$\s708,98Fecha em 18 de jan\./)
    await expect.element(nubank).toHaveTextContent(/Disponível R\$\s3\.719,50/)
    await expect
      .element(
        nubank.getByRole('meter', {
          name: 'Limite usado do cartão Nubank da casa',
        }),
      )
      .toHaveAttribute('aria-valuenow', '428050')

    const itau = tile('Itaú Click')
    await expect
      .element(itau)
      .toHaveTextContent(/Fatura abertaR\$\s1\.084,23Fecha em 5 de jan\./)
    await expect.element(itau).not.toHaveTextContent('A pagar')
  })

  test('says when a closed invoice is overdue', async () => {
    store.cards = store.cards.map((card) =>
      card.id === 'card-nubank' ? { ...card, dueDay: 21 } : card,
    )
    renderApp('/cards')
    await expect
      .element(tile('Nubank da casa'))
      .toHaveTextContent('Vencida em 21 de dez.')
  })

  test('leads to the invoice that waits for payment', async () => {
    const { router } = renderApp('/cards')
    await tile('Nubank da casa')
      .getByRole('link', { name: 'Ver faturas' })
      .click()
    await expect.element(invoice('dezembro')).toBeVisible()
    expect(router.state.location.pathname).toBe('/cards/card-nubank')
  })

  test('offers a retry when it cannot be read', async () => {
    worker.use(http.get(listPath, failure))
    renderApp('/cards')
    await expect.element(button('Tentar novamente')).toBeVisible()
    worker.resetHandlers()
    await button('Tentar novamente').click()
    await expect.element(tile('Nubank da casa')).toBeVisible()
  })

  test('invites to add the first card', async () => {
    store.cards = []
    renderApp('/cards')
    await button('Adicionar o primeiro cartão').click()
    await expect
      .element(dialog().getByRole('textbox', { name: 'Nome do cartão' }))
      .toBeVisible()
  })

  test('creates a card', async () => {
    renderApp('/cards')
    await button('Novo cartão').click()
    await dialog()
      .getByRole('textbox', { name: 'Nome do cartão' })
      .fill('Cartão da viagem')
    await dialog()
      .getByRole('combobox', { name: /Bandeira/ })
      .click()
    await page.getByRole('option', { name: 'Elo' }).click()
    await dialog().getByRole('button', { name: 'Informar dígitos' }).click()
    for (const [field, value] of [
      ['Últimos 4 dígitos', '1234'],
      ['Limite', '2500'],
      ['Fecha no dia', '10'],
      ['Vence no dia', '20'],
    ] as const) {
      await dialog().getByRole('textbox', { name: field }).fill(value)
      await userEvent.keyboard('{Enter}')
    }
    await dialog().getByRole('button', { name: 'Criar cartão' }).click()

    const created = tile('Cartão da viagem')
    await expect.element(created).toHaveTextContent('Elo · final 1234')
    await expect.element(created).toHaveTextContent(/Disponível R\$\s2\.500,00/)
    expect(store.cards.at(-1)).toMatchObject({
      closingDay: 10,
      dueDay: 20,
      limitCents: 250_000,
      payingAccountId: 'acc-joint',
      workspaceId: 'ws-casa',
    })
  })

  test('edits a card', async () => {
    renderApp('/cards')
    await button('Editar Itaú Click').click()
    await dialog()
      .getByRole('textbox', { name: 'Nome do cartão' })
      .fill('Itaú da casa')
    await dialog().getByRole('button', { name: 'Salvar' }).click()
    await expect.element(tile('Itaú da casa')).toBeVisible()
  })

  test('changes the last digits, but not the days of a card with purchases', async () => {
    renderApp('/cards')
    await button('Editar Itaú Click').click()
    const digits = dialog().getByRole('textbox', { name: /dígitos/ })
    await digits.fill('4321')
    await dialog().getByRole('button', { name: 'Salvar' }).click()
    await expect.element(tile('Itaú Click')).toHaveTextContent('4321')

    const change = await fetch('/api/workspaces/ws-casa/cards/card-itau', {
      body: JSON.stringify({ closingDay: 9 }),
      method: 'PATCH',
    })
    expect(change.status).toBe(409)
  })

  test('shows the refusal of the server in the dialog', async () => {
    worker.use(
      http.patch(cardPath, () =>
        HttpResponse.json(
          { message: 'Escolha a conta que paga a fatura.' },
          { status: 422 },
        ),
      ),
    )
    renderApp('/cards')
    await button('Editar Itaú Click').click()
    await dialog().getByRole('button', { name: 'Salvar' }).click()
    await expect
      .element(dialog().getByRole('alert'))
      .toHaveTextContent('Escolha a conta que paga a fatura.')
  })

  test('archives a card with nothing to pay after a confirmation', async () => {
    store.transactions = store.transactions.filter(
      ({ cardId }) => cardId !== 'card-itau',
    )
    renderApp('/cards')
    await button('Arquivar Itaú Click').click()
    await page
      .getByRole('alertdialog')
      .getByRole('button', { name: 'Arquivar cartão' })
      .click()
    await expect.element(tile('Itaú Click')).not.toBeInTheDocument()
    await expect.element(tile('Nubank da casa')).toBeVisible()
  })

  test('refuses to archive a card that still has something to pay', async () => {
    renderApp('/cards')
    await button('Arquivar Nubank da casa').click()
    const confirmation = page.getByRole('alertdialog')
    await confirmation.getByRole('button', { name: 'Arquivar cartão' }).click()
    await expect
      .element(confirmation.getByRole('alert'))
      .toHaveTextContent('Pague as faturas antes de arquivar.')
    expect(store.cards.find(({ id }) => id === 'card-nubank')?.archived).toBe(
      false,
    )
  })

  test('gives a viewer no write button', async () => {
    renderApp('/cards', { session: viewer })
    await expect.element(tile('Nubank da casa')).toBeVisible()
    await expect.element(button('Novo cartão')).not.toBeInTheDocument()
    await expect.element(button(/^Editar/)).not.toBeInTheDocument()
    await expect.element(button(/^Arquivar/)).not.toBeInTheDocument()
  })
})

describe('the page of a card', () => {
  test('opens the oldest invoice that waits for payment', async () => {
    const held = holdResponse()
    worker.use(http.get(cardPath, held.resolver))
    renderApp('/cards/card-nubank')
    await expect
      .element(page.getByRole('status', { name: 'Carregando cartão' }))
      .toHaveAttribute('aria-busy', 'true')
    held.release()

    const summary = invoice('dezembro')
    await expect.element(summary).toHaveTextContent('Fechada')
    await expect.element(summary).toHaveTextContent(/Total\s*R\$\s1\.238,88/)
    await expect
      .element(summary)
      .toHaveTextContent('Compras de18 de nov. a 17 de dez.')
    await expect.element(summary).toHaveTextContent('Fechamento18/12/2026')
    await expect.element(summary).toHaveTextContent('Vencimento25/12/2026')
    await expect.element(purchases()).toHaveTextContent('Geladeira')
    await expect.element(purchases()).toHaveTextContent('Parcela 3/12')
  })

  test('opens the open invoice when nothing waits', async () => {
    renderApp('/cards/card-itau')
    await expect
      .element(page.getByRole('region', { name: 'Fatura de janeiro de 2027' }))
      .toHaveTextContent('Aberta')
  })

  test('chooses an invoice by its month, with its status and payments', async () => {
    const { router } = renderApp('/cards/card-itau')
    await page.getByRole('link', { name: /Dezembro de 2026 Paga/ }).click()
    await expect.element(invoice('dezembro')).toHaveTextContent('Paga')
    await expect.element(payments()).toHaveTextContent('Conta conjunta')
    await expect.element(payments()).toHaveTextContent(/R\$\s389,23/)
    expect(router.state.location.search).toEqual({ invoice: '2026-12' })
  })

  test('AC-6: a purchase on the closing day is in the next invoice', async () => {
    store.transactions = store.transactions.map((transaction) =>
      transaction.id === 'casa-cinema'
        ? { ...transaction, date: '2026-12-18' }
        : transaction,
    )
    renderApp('/cards/card-nubank?invoice=2026-12')
    await expect
      .element(invoice('dezembro'))
      .toHaveTextContent(
        'Uma compra feita no dia 18, o do fechamento, já entra na fatura seguinte.',
      )
    await expect.element(purchases()).not.toHaveTextContent('Cinema em família')

    await page.getByRole('link', { name: /Janeiro de 2027/ }).click()
    await expect.element(purchases()).toHaveTextContent('Cinema em família')
  })

  test('AC-7 AC-9: paying in part and then the rest', async () => {
    renderApp('/cards/card-nubank')
    await expect
      .element(page.getByText(/Disponível R\$\s3\.719,50/))
      .toBeVisible()
    const spent = decemberExpenses()

    await openPayment()
    await expect
      .element(dialog().getByRole('textbox', { name: 'Valor' }))
      .toHaveValue('R$\u00a01.238,88')
    await dialog().getByRole('textbox', { name: 'Valor' }).fill('238,88')
    await expect
      .element(dialog())
      .toHaveTextContent(
        /ficam R\$\s1\.000,00 a pagar\. Juros e multa não são calculados aqui\./,
      )
    await dialog().getByRole('button', { name: 'Pagar' }).click()

    const summary = invoice('dezembro')
    await expect.element(summary).toHaveTextContent('Paga em parte')
    await expect
      .element(summary)
      .toHaveTextContent(/Falta pagar\s*R\$\s1\.000,00/)
    await expect
      .element(page.getByText(/Disponível R\$\s3\.958,38/))
      .toBeVisible()

    await pay()
    await expect.element(summary).toHaveTextContent(/Falta pagar\s*R\$\s0,00/)
    await expect.element(summary).toHaveTextContent('Paga')
    await expect.element(summary).not.toHaveTextContent('Paga em parte')
    await expect.element(button('Pagar fatura')).not.toBeInTheDocument()
    await expect
      .element(page.getByText(/Disponível R\$\s4\.958,38/))
      .toBeVisible()

    expect(decemberExpenses()).toBe(spent)
    expect(paymentsOfDecember()).toMatchObject([
      {
        accountId: 'acc-joint',
        amountCents: 23_888,
        categoryId: null,
        date: '2026-12-23',
        status: 'settled',
      },
      { amountCents: 100_000 },
    ])
  })

  test('AC-7: paying an open invoice early keeps it open', async () => {
    const { router } = renderApp('/cards/card-itau')
    await pay()
    const summary = page.getByRole('region', {
      name: 'Fatura de janeiro de 2027',
    })
    await expect.element(summary).toHaveTextContent(/Falta pagar\s*R\$\s0,00/)
    await expect.element(summary).toHaveTextContent('Aberta')
    expect(router.state.location.search).toEqual({ invoice: '2027-01' })
  })

  test('refuses more than what is left', async () => {
    renderApp('/cards/card-nubank')
    await pay('1238,89')
    await expect
      .element(dialog().getByRole('alert'))
      .toHaveTextContent(
        /não pode passar do que falta pagar \(R\$\s1\.238,88\)/,
      )
    expect(paymentsOfDecember()).toEqual([])
  })

  test('AC-14: refuses a payment dated in a closed month', async () => {
    renderApp('/cards/card-nubank')
    await openPayment()
    await dialog().getByRole('button', { name: /^Data/ }).click()
    await button(/mês anterior/i).click()
    await button(/mês anterior/i).click()
    await button(/15 de outubro/i).click()
    await dialog().getByRole('button', { name: 'Pagar' }).click()
    await expect
      .element(dialog().getByRole('alert'))
      .toHaveTextContent('Outubro de 2026 está fechado.')
    expect(paymentsOfDecember()).toEqual([])
  })

  test('says that an unknown card was not found, with the way back', async () => {
    const { router } = renderApp('/cards/card-nothing')
    await expect.element(page.getByText('Cartão não encontrado')).toBeVisible()
    await page.getByRole('link', { name: 'Voltar para cartões' }).click()
    await expect.poll(() => router.state.location.pathname).toBe('/cards')
  })

  test('offers a retry when it cannot be read', async () => {
    worker.use(http.get(cardPath, failure))
    renderApp('/cards/card-nubank')
    await expect.element(button('Tentar novamente')).toBeVisible()
    worker.resetHandlers()
    await button('Tentar novamente').click()
    await expect.element(invoice('dezembro')).toBeVisible()
  })

  test('gives a viewer no write button', async () => {
    renderApp('/cards/card-nubank', { session: viewer })
    await expect.element(invoice('dezembro')).toBeVisible()
    await expect.element(button('Pagar fatura')).not.toBeInTheDocument()
  })

  test('the server refuses the writes of a viewer', async () => {
    renderApp('/cards', { session: viewer })
    await expect.element(tile('Nubank da casa')).toBeVisible()
    const response = await fetch(
      '/api/workspaces/ws-casa/cards/card-nubank/invoices/2026-12/payments',
      { body: '{}', method: 'POST' },
    )
    expect(response.status).toBe(403)
  })
})
