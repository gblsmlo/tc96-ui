import { http, HttpResponse } from 'msw/http'
import { describe, expect, test } from 'vitest'
import { page, userEvent } from 'vitest/browser'
import type { Transaction } from '../domain/types.ts'
import { worker } from '../mocks/browser.ts'
import { today } from '../mocks/records/today.ts'
import { store } from '../mocks/store.ts'
import { rowOf } from '../pages/page-transactions/rows.ts'
import { holdResponse } from './held-response.ts'
import { renderApp } from './render-app.tsx'

const listUrl = '/api/workspaces/:workspaceId/transactions'

const button = (name: string) => page.getByRole('button', { exact: true, name })
const open = (title: string) => button(`Abrir ${title}`)
const row = (title: string) =>
  page.getByRole('row', { name: new RegExp(title) }).first()
const bell = () => page.getByRole('button', { name: /^Notificações/ })
const dialog = () => page.getByRole('dialog')
const summary = () => page.getByLabelText('Resumo do mês')

const titled = (title: string) =>
  store.transactions.filter((transaction) => transaction.title === title)

async function choose(field: RegExp | string, option: string) {
  await dialog().getByRole('combobox', { name: field }).click()
  await page.getByRole('option', { exact: true, name: option }).click()
}

async function describeAs(title: string) {
  await button('Sem descrição').click()
  await userEvent.keyboard(`${title}{Enter}`)
}

async function newExpense(title: string, amount: string) {
  await button('Novo lançamento').click()
  await dialog().getByRole('textbox', { name: 'Valor' }).fill(amount)
  await describeAs(title)
}

async function searchFor(title: string) {
  await page.getByRole('searchbox', { name: /Buscar/ }).fill(title)
  await userEvent.keyboard('{Enter}')
}

async function filterBy(filter: string, option: string) {
  await page.getByRole('button', { name: /Exibição/ }).click()
  await page.getByRole('menuitem', { name: new RegExp(`^${filter}`) }).click()
  await page.getByRole('menu').last().getByText(option, { exact: true }).click()
  await userEvent.keyboard('{Escape}{Escape}')
}

describe('the row of a transaction', () => {
  const base = store.transactions[0] as Transaction
  const transaction = (fields: Partial<Transaction>): Transaction => ({
    ...base,
    accountId: 'acc-joint',
    cardId: null,
    counterpartAccountId: null,
    date: today,
    status: 'settled',
    ...fields,
  })

  test.each([
    ['income', 'other_income'],
    ['expense', 'expense'],
    ['transfer', 'transfer'],
    ['invoice_payment', 'transfer'],
  ] as const)('D-4: %s is shown as %s', (kind, shown) => {
    expect(rowOf(transaction({ kind }), today).kind).toBe(shown)
  })

  test.each([
    ['expected', '2026-12-22', 'overdue'],
    ['expected', today, 'open'],
    ['settled', '2026-12-01', 'settled'],
  ] as const)('D-4: %s on %s is %s', (status, date, situation) => {
    expect(rowOf(transaction({ date, status }), today).situation).toBe(
      situation,
    )
  })

  test('D-5: a purchase names its card as the account', () => {
    const shown = rowOf(
      transaction({ accountId: null, cardId: 'card-nubank', kind: 'expense' }),
      today,
    )
    expect(shown.accountId).toBe('card-nubank')
  })

  test('an invoice payment moves money from the account to the card', () => {
    const shown = rowOf(
      transaction({ cardId: 'card-itau', kind: 'invoice_payment' }),
      today,
    )
    expect(shown).toMatchObject({
      accountId: 'acc-joint',
      counterpartAccountId: 'card-itau',
    })
  })
})

describe('the list of the month', () => {
  test('AC-18: shows that it is loading', async () => {
    const held = holdResponse()
    worker.use(http.get(listUrl, held.resolver))
    renderApp('/transactions')
    // The first page of the file also loads its code.
    await expect
      .poll(() => document.querySelector('[aria-busy="true"]'), {
        timeout: 12_000,
      })
      .not.toBeNull()
    held.release()
    await expect.element(open('Conta de luz')).toBeInTheDocument()
  })

  test('AC-18: offers to try again after an error', async () => {
    worker.use(
      http.get(listUrl, () => HttpResponse.json(null, { status: 500 })),
    )
    renderApp('/transactions')
    await expect
      .element(page.getByText('Não foi possível listar as transações'))
      .toBeVisible()
    await expect
      .element(page.getByRole('button', { name: /Tentar/ }))
      .toBeVisible()
    worker.resetHandlers()
    await page.getByRole('button', { name: /Tentar/ }).click()
    await expect.element(open('Conta de luz')).toBeInTheDocument()
  })

  test('AC-18: an empty month says how to record', async () => {
    renderApp('/transactions?month=2025-01')
    await expect
      .element(page.getByText(/Registre em “Novo lançamento”/))
      .toBeVisible()
  })

  test('sums what was received and spent in the month', async () => {
    renderApp('/transactions')
    await expect.element(summary()).toHaveTextContent('ReceitasR$ 6.000,00')
    await expect.element(summary()).toHaveTextContent('DespesasR$ 6.488,66')
    await expect.element(summary()).toHaveTextContent('Sobra-R$ 488,66')
  })

  test('D-12: the month switcher changes the month of the list', async () => {
    const { router } = renderApp('/transactions')
    await expect.element(open('Presentes de Natal')).toBeInTheDocument()
    await button('Próximo mês').click()
    await expect.poll(() => router.state.location.search.month).toBe('2027-01')
    await expect.element(open('Passagens para Salvador')).toBeInTheDocument()
    await expect.element(open('Presentes de Natal')).not.toBeInTheDocument()
  })

  test('searches by the description, without accents', async () => {
    renderApp('/transactions')
    const field = page.getByRole('searchbox', { name: /Buscar pela descrição/ })
    await field.fill('farmacia')
    await userEvent.keyboard('{Enter}')
    await expect.element(open('Conta de luz')).not.toBeInTheDocument()
    await expect.element(open('Farmácia')).toBeInTheDocument()
  })

  test('filters by account', async () => {
    renderApp('/transactions')
    await expect.element(open('Conta de luz')).toBeInTheDocument()
    await filterBy('Conta', 'Carteira')
    await expect.element(open('Conta de luz')).not.toBeInTheDocument()
    await expect.element(open('Hortifruti')).toBeInTheDocument()
    await expect.element(open('Saque para a carteira')).toBeInTheDocument()
  })

  test('filters by tag', async () => {
    renderApp('/transactions')
    await expect.element(open('Conta de luz')).toBeInTheDocument()
    await filterBy('Tag', 'Natal')
    await expect.element(open('Conta de luz')).not.toBeInTheDocument()
    await expect.element(open('Presentes de Natal')).toBeInTheDocument()
  })

  test('the view A pagar keeps the expected expenses', async () => {
    renderApp('/transactions')
    await expect.element(open('Presentes de Natal')).toBeInTheDocument()
    await page.getByRole('button', { name: /^Todas/ }).click()
    await page.getByRole('button', { name: /^A pagar/ }).click()
    await expect.element(open('Presentes de Natal')).not.toBeInTheDocument()
    await expect.element(open('Conta de luz')).toBeInTheDocument()
  })

  test('a separate workspace does not ask who paid', async () => {
    renderApp('/transactions', {
      session: { personId: 'helena', workspaceId: 'ws-helena' },
    })
    await button('Novo lançamento').click()
    await expect
      .element(dialog().getByRole('combobox', { name: /Tipo/ }))
      .toBeVisible()
    await expect
      .element(dialog().getByRole('combobox', { name: /Quem pagou/ }))
      .not.toBeInTheDocument()
  })
})

describe('a new entry', () => {
  test('AC-8: R$ 100,00 in 12 parts keeps the indivisible cents in the first', async () => {
    renderApp('/transactions')
    await newExpense('Curso de inglês', '100')
    await choose(/^Conta ou cartão/, 'Itaú Click (cartão)')
    await button('Continuar').click()
    await expect
      .element(dialog().getByRole('combobox', { name: /Situação/ }))
      .not.toBeInTheDocument()
    await choose(/^Repetir/, 'Parcelado')
    await dialog().getByRole('textbox', { name: 'Parcelas' }).fill('12')
    await userEvent.tab()
    await expect
      .element(
        dialog().getByText(
          'Serão criadas 12 parcelas: a primeira de R$ 8,37 e as outras de R$ 8,33.',
        ),
      )
      .toBeVisible()
    await button('Lançar').click()
    await expect.element(dialog()).not.toBeInTheDocument()

    const parts = titled('Curso de inglês')
    expect(parts.map(({ amountCents }) => amountCents)).toEqual([
      837,
      ...Array.from({ length: 11 }, () => 833),
    ])
    expect(parts.map(({ date }) => date.slice(0, 7))).toEqual([
      '2026-12',
      ...Array.from(
        { length: 11 },
        (_, index) => `2027-${String(index + 1).padStart(2, '0')}`,
      ),
    ])
    await expect.element(row('Curso de inglês')).toHaveTextContent('R$ 8,37')
    await button('Próximo mês').click()
    await expect.element(row('Curso de inglês')).toHaveTextContent('R$ 8,33')
  })

  test('AC-17: an expense that passes 80% of its budget raises the bell count', async () => {
    renderApp('/transactions')
    await expect.element(bell()).toHaveAccessibleName(/5/)
    await newExpense('Material escolar', '30')
    await choose(/^Categoria/, 'Educação')
    await button('Continuar').click()
    await button('Lançar').click()
    await expect.element(bell()).toHaveAccessibleName(/6/)
  })

  test('an expense a person paid with their own money has no account', async () => {
    renderApp('/transactions')
    await newExpense('Flores', '45')
    await choose(/^Quem pagou/, 'Caio Lima')
    await button('Continuar').click()
    await button('Lançar').click()
    await expect.element(open('Flores')).toBeInTheDocument()
    expect(titled('Flores')).toMatchObject([
      { accountId: null, amountCents: 4500, paidById: 'caio' },
    ])
  })

  test('a receipt does not go to a card', async () => {
    renderApp('/transactions')
    await newExpense('Venda da bicicleta', '200')
    await choose(/^Conta ou cartão/, 'Itaú Click (cartão)')
    await choose(/^Tipo/, 'Receita')
    await button('Continuar').click()
    await expect
      .element(
        dialog().getByText('Uma receita entra em uma conta, não em um cartão.'),
      )
      .toBeVisible()
    expect(titled('Venda da bicicleta')).toEqual([])
  })

  test('shows the message of a refused write in the dialog', async () => {
    worker.use(
      http.post('/api/workspaces/:workspaceId/entries', () =>
        HttpResponse.json({ message: 'Mês fechado.' }, { status: 409 }),
      ),
    )
    renderApp('/transactions')
    await newExpense('Pão', '10')
    await button('Continuar').click()
    await button('Lançar').click()
    await expect
      .element(dialog().getByRole('alert'))
      .toHaveTextContent('Mês fechado.')
  })

  test('transfers between accounts, without offering the cards', async () => {
    renderApp('/transactions')
    await button('Transferir').click()
    await dialog().getByRole('textbox', { name: 'Valor' }).fill('150')
    await dialog()
      .getByRole('combobox', { name: /Conta de destino/ })
      .click()
    await expect
      .element(page.getByRole('option', { name: /Itaú Click/ }))
      .not.toBeInTheDocument()
    await page.getByRole('option', { name: /Poupança da casa/ }).click()
    await dialog()
      .getByRole('button', { name: /^Transferir/ })
      .click()
    await expect.element(open('Transferência')).toBeInTheDocument()
    expect(titled('Transferência')).toMatchObject([
      {
        accountId: 'acc-joint',
        amountCents: 15_000,
        counterpartAccountId: 'acc-savings',
        date: today,
        status: 'settled',
      },
    ])
  })
})

describe('an open transaction', () => {
  test('marks an expected expense as paid today', async () => {
    renderApp('/transactions')
    await open('Conta de luz').click()
    await button('Marcar como paga').click()
    await expect.element(dialog()).not.toBeInTheDocument()
    await expect.element(row('Conta de luz')).toHaveTextContent('Efetivado')
    expect(
      store.transactions.find(({ id }) => id === 'casa-energy-2026-12'),
    ).toMatchObject({ date: today, status: 'settled' })
  })

  test('marks an expected income as received', async () => {
    renderApp('/transactions')
    await open('Reembolso do plano de saúde').click()
    await button('Marcar como recebida').click()
    await expect
      .element(row('Reembolso do plano de saúde'))
      .toHaveTextContent('Efetivado')
  })

  test('edits the transaction', async () => {
    renderApp('/transactions')
    await open('Cinema em família').click()
    await button('Editar').click()
    await dialog().getByRole('textbox', { name: 'Valor' }).fill('140')
    await button('Continuar').click()
    await button('Salvar').click()
    await expect
      .element(row('Cinema em família'))
      .toHaveTextContent('R$ 140,00')
    expect(titled('Cinema em família')).toMatchObject([
      { amountCents: 14_000, cardId: 'card-nubank', tagIds: ['tag-bia'] },
    ])
  })

  test('deletes after confirming', async () => {
    renderApp('/transactions')
    await open('Cinema em família').click()
    await button('Excluir').click()
    await page
      .getByRole('alertdialog')
      .getByRole('button', { name: 'Excluir' })
      .click()
    await expect.element(open('Cinema em família')).not.toBeInTheDocument()
    expect(titled('Cinema em família')).toEqual([])
  })

  test('deletes only this one of a series', async () => {
    renderApp('/transactions')
    await searchFor('Geladeira')
    await open('Geladeira').click()
    await button('Excluir').click()
    await button('Só esta').click()
    await expect.element(open('Geladeira')).not.toBeInTheDocument()
    expect(titled('Geladeira')).toHaveLength(11)
  })

  test('deletes this one of a series and the next ones', async () => {
    renderApp('/transactions')
    await searchFor('Geladeira')
    await open('Geladeira').click()
    await button('Excluir').click()
    await button('Esta e as próximas').click()
    await expect.element(open('Geladeira')).not.toBeInTheDocument()
    expect(titled('Geladeira').map(({ date }) => date)).toEqual([
      '2026-10-08',
      '2026-11-08',
    ])
  })

  test('says where an invoice payment is changed', async () => {
    renderApp('/transactions')
    await open('Pagamento da fatura Itaú Click').click()
    await expect
      .element(dialog().getByRole('link', { name: /fatura de .* do cartão/ }))
      .toBeVisible()
    await expect.element(button('Editar')).not.toBeInTheDocument()
  })

  test('AC-14: a closed month refuses a deletion with the message of the server', async () => {
    renderApp('/transactions?month=2026-10')
    await open('Aluguel do apartamento').click()
    await button('Excluir').click()
    await button('Só esta').click()
    await expect
      .element(page.getByRole('alert'))
      .toHaveTextContent('Outubro de 2026 está fechado.')
    expect(titled('Aluguel do apartamento')).toHaveLength(4)
  })

  test('AC-14: a closed month refuses an edit', async () => {
    renderApp('/transactions?month=2026-10')
    await open('Aluguel do apartamento').click()
    await button('Editar').click()
    await button('Continuar').click()
    await button('Salvar').click()
    await expect
      .element(dialog().getByRole('alert'))
      .toHaveTextContent('Outubro de 2026 está fechado.')
  })
})

describe('a viewer', () => {
  test('AC-2: reads the list and sees no write button', async () => {
    renderApp('/transactions', {
      session: { personId: 'lucia', workspaceId: 'ws-casa' },
    })
    await open('Conta de luz').click()
    await expect.element(dialog().getByText('R$ 205,00')).toBeVisible()
    for (const name of ['Editar', 'Excluir', 'Marcar como paga'])
      await expect.element(button(name)).not.toBeInTheDocument()
    await userEvent.keyboard('{Escape}')
    await expect.element(button('Novo lançamento')).not.toBeInTheDocument()
    await expect.element(button('Transferir')).not.toBeInTheDocument()
  })
})
