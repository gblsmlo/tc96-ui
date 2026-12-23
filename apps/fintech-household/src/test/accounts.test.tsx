import { http, HttpResponse } from 'msw/http'
import { describe, expect, test } from 'vitest'
import { page, userEvent } from 'vitest/browser'
import { accountBalances, statementOf } from '../domain/balances.ts'
import { formatCents } from '../domain/format.ts'
import { financialMonth } from '../domain/months.ts'
import { worker } from '../mocks/browser.ts'
import { today } from '../mocks/records/today.ts'
import { store } from '../mocks/store.ts'
import { statementRecordsOf } from '../pages/page-account/statement-records.ts'
import { holdResponse } from './held-response.ts'
import { renderApp } from './render-app.tsx'

const listPath = '/api/workspaces/:workspaceId/accounts'
const statementPath =
  '/api/workspaces/:workspaceId/accounts/:accountId/statement'
const viewer = { personId: 'lucia', workspaceId: 'ws-casa' }
const names = ['Conta conjunta', 'Poupança da casa', 'Carteira']

const button = (name: string | RegExp) => page.getByRole('button', { name })
const dialog = () => page.getByRole('dialog')
const alertDialog = () => page.getByRole('alertdialog')
const tile = (name: string) => page.getByRole('article', { name })
const totals = () => page.getByRole('region', { name: 'Total das contas' })
const failure = () => HttpResponse.json(null, { status: 500 })

const casa = <T extends { workspaceId: string }>(records: readonly T[]) =>
  records.filter(({ workspaceId }) => workspaceId === 'ws-casa')

const balancesOfCasa = () =>
  accountBalances({
    accounts: casa(store.accounts),
    cards: casa(store.cards),
    financialMonth: financialMonth('2026-12', 1),
    today,
    transactions: casa(store.transactions),
  })

const balanceOf = (accountId: string) => {
  const balance = balancesOfCasa().find((own) => own.accountId === accountId)
  if (!balance) throw new Error(`No account ${accountId}`)
  return balance
}

/** The money as the screen writes it; the space after R$ is not a plain one. */
const money = (cents: number) => formatCents(cents).replace(/\s/g, ' ')
const plain = (text: string | null) => (text ?? '').replace(/\s/g, ' ')

const centsAfter = (label: string, text: string) => {
  const found = new RegExp(`${label}.*?(-?)R\\$ ([\\d.]+),(\\d\\d)`).exec(
    plain(text),
  )
  if (!found) throw new Error(`No amount after ${label} in ${text}`)
  const [, sign, units = '', cents = ''] = found
  return Number(`${sign}${units.replaceAll('.', '')}${cents}`)
}

const textOf = (locator: ReturnType<typeof tile>) =>
  locator.element().textContent ?? ''

const statementOfMonth = (accountId: string, month: string) => {
  const account = store.accounts.find(({ id }) => id === accountId)
  if (!account) throw new Error(`No account ${accountId}`)
  const all = statementOf(account, store.transactions)
  const { end, start } = financialMonth(month, 1)
  return {
    lines: all.filter(
      ({ transaction: { date } }) => date >= start && date <= end,
    ),
    openingCents:
      all.findLast(({ transaction }) => transaction.date < start)
        ?.balanceCents ?? account.openingBalanceCents,
  }
}

/** The rows of the statement on screen, without the header. */
const rows = () => page.getByRole('row').elements().slice(1)

/** The balance is the last cell with an amount. */
const balanceIn = (row: Element) => {
  const amounts = plain(row.textContent).match(/-?R\$ [\d.]+,\d\d/g)
  return amounts?.at(-1)
}

describe('the accounts', () => {
  test('AC-18: shows the loading state and then the accounts by type', async () => {
    const held = holdResponse()
    worker.use(http.get(listPath, held.resolver))
    renderApp('/accounts')
    await expect
      .element(page.getByRole('status', { name: 'Carregando contas' }))
      .toHaveAttribute('aria-busy', 'true')
    held.release()

    for (const [type, name] of [
      ['Conta corrente', 'Conta conjunta'],
      ['Poupança', 'Poupança da casa'],
      ['Carteira', 'Carteira'],
    ] as const)
      await expect
        .element(
          page
            .getByRole('region', { name: type })
            .getByRole('article', { name }),
        )
        .toBeVisible()
    await expect.element(tile('Conta conjunta')).toHaveTextContent('Itaú')
    await expect.element(tile('Conta do Caio')).not.toBeInTheDocument()
    await expect
      .element(page.getByRole('region', { name: 'Investimento' }))
      .not.toBeInTheDocument()
  })

  test('AC-5: each total is the sum of the accounts', async () => {
    renderApp('/accounts')
    await expect.element(tile('Conta conjunta')).toBeVisible()

    for (const name of names) {
      const { id } = casa(store.accounts).find((own) => own.name === name)!
      const { balanceCents, expectedBalanceCents } = balanceOf(id)
      expect(centsAfter('Saldo atual', textOf(tile(name)))).toBe(balanceCents)
      expect(centsAfter('Saldo previsto', textOf(tile(name)))).toBe(
        expectedBalanceCents,
      )
    }
    const sum = (label: string) =>
      names.reduce(
        (total, name) => total + centsAfter(label, textOf(tile(name))),
        0,
      )
    const shown = textOf(totals())
    expect(centsAfter('Total atual', shown)).toBe(sum('Saldo atual'))
    expect(centsAfter('Total previsto em 31/12/2026', shown)).toBe(
      sum('Saldo previsto'),
    )
    await expect.element(totals()).toHaveTextContent('falta receber')
  })

  test('a negative balance is told in text and sign', async () => {
    store.accounts = store.accounts.map((account) =>
      account.id === 'acc-wallet'
        ? { ...account, openingBalanceCents: -900_000 }
        : account,
    )
    renderApp('/accounts')
    const wallet = tile('Carteira')
    await expect.element(wallet).toHaveTextContent('Negativo')
    expect(plain(textOf(wallet))).toContain(
      money(balanceOf('acc-wallet').balanceCents),
    )
    expect(money(balanceOf('acc-wallet').balanceCents)).toMatch(/^-/)
  })

  test('leads to the page of the account', async () => {
    const { router } = renderApp('/accounts')
    await tile('Conta conjunta')
      .getByRole('link', { name: 'Conta conjunta' })
      .click()
    await expect
      .element(page.getByRole('heading', { level: 2, name: 'Conta conjunta' }))
      .toBeVisible()
    expect(router.state.location.pathname).toBe('/accounts/acc-joint')
  })

  test('offers a retry when they cannot be read', async () => {
    worker.use(http.get(listPath, failure))
    renderApp('/accounts')
    await expect.element(button('Tentar novamente')).toBeVisible()
    worker.resetHandlers()
    await button('Tentar novamente').click()
    await expect.element(tile('Conta conjunta')).toBeVisible()
  })

  test('invites to add the first account', async () => {
    store.accounts = []
    renderApp('/accounts')
    await button('Adicionar a primeira conta').click()
    await expect
      .element(dialog().getByRole('textbox', { name: 'Nome da conta' }))
      .toBeVisible()
  })

  test('creates an account with a negative opening balance', async () => {
    renderApp('/accounts')
    await button('Nova conta').click()
    await dialog()
      .getByRole('textbox', { name: 'Nome da conta' })
      .fill('Conta da reforma')
    await dialog().getByRole('combobox', { name: /Tipo/ }).click()
    await page.getByRole('option', { name: 'Investimento' }).click()
    await dialog().getByRole('button', { name: 'Opcional' }).click()
    await dialog().getByRole('textbox', { name: 'Instituição' }).fill('XP')
    await userEvent.keyboard('{Enter}')
    await dialog().getByRole('textbox', { name: 'Saldo inicial' }).fill('-150')
    await userEvent.keyboard('{Enter}')
    await dialog().getByRole('button', { name: 'Criar conta' }).click()

    const created = tile('Conta da reforma')
    await expect.element(created).toHaveTextContent('XP')
    await expect.element(created).toHaveTextContent('Negativo')
    expect(centsAfter('Saldo atual', textOf(created))).toBe(-15_000)
    expect(store.accounts.at(-1)).toMatchObject({
      openingBalanceCents: -15_000,
      type: 'investment',
      workspaceId: 'ws-casa',
    })
  })

  test('edits an account, and its balance follows', async () => {
    const before = balanceOf('acc-joint').balanceCents
    renderApp('/accounts')
    await button('Editar Conta conjunta').click()
    await dialog()
      .getByRole('textbox', { name: 'Nome da conta' })
      .fill('Conta do casal')
    await dialog().getByRole('button', { name: 'Salvar' }).click()

    await expect.element(tile('Conta do casal')).toBeVisible()
    expect(centsAfter('Saldo atual', textOf(tile('Conta do casal')))).toBe(
      before,
    )
  })

  test('shows the refusal of the server in the dialog', async () => {
    worker.use(
      http.post(listPath, () =>
        HttpResponse.json(
          { message: 'Informe o nome da conta.' },
          { status: 422 },
        ),
      ),
    )
    renderApp('/accounts')
    await button('Nova conta').click()
    await dialog()
      .getByRole('textbox', { name: 'Nome da conta' })
      .fill('Outra conta')
    await dialog().getByRole('button', { name: 'Criar conta' }).click()
    await expect
      .element(dialog().getByRole('alert'))
      .toHaveTextContent('Informe o nome da conta.')
  })

  test('an account that pays a card cannot be archived', async () => {
    renderApp('/accounts')
    await button('Arquivar Conta conjunta').click()
    await alertDialog().getByRole('button', { name: 'Arquivar conta' }).click()
    await expect
      .element(alertDialog().getByRole('alert'))
      .toHaveTextContent(
        'Esta conta paga a fatura de Nubank da casa e Itaú Click.',
      )
    expect(store.accounts.find(({ id }) => id === 'acc-joint')?.archived).toBe(
      false,
    )
  })

  test('archives an account, out of the totals, and restores it', async () => {
    const all = balancesOfCasa().reduce(
      (total, { balanceCents }) => total + balanceCents,
      0,
    )
    const savings = balanceOf('acc-savings').balanceCents
    renderApp('/accounts')
    await button('Arquivar Poupança da casa').click()
    await alertDialog().getByRole('button', { name: 'Arquivar conta' }).click()

    await expect.element(tile('Poupança da casa')).not.toBeInTheDocument()
    await expect
      .element(totals())
      .toHaveTextContent(`Total atual${money(all - savings)}`)
    await expect
      .element(button('Restaurar Poupança da casa'))
      .not.toBeInTheDocument()

    await button('Contas arquivadas (1)').click()
    await button('Restaurar Poupança da casa').click()
    await expect.element(tile('Poupança da casa')).toBeVisible()
    await expect.element(totals()).toHaveTextContent(`Total atual${money(all)}`)
  })

  test('AC-2: a viewer has no write button', async () => {
    store.accounts = store.accounts.map((account) =>
      account.id === 'acc-wallet' ? { ...account, archived: true } : account,
    )
    renderApp('/accounts', { session: viewer })
    await expect.element(tile('Conta conjunta')).toBeVisible()
    await button('Contas arquivadas (1)').click()
    await expect
      .element(page.getByRole('link', { name: 'Carteira' }))
      .toBeVisible()
    for (const name of [/Nova conta/, /^Editar/, /^Arquivar/, /^Restaurar/])
      await expect.element(button(name)).not.toBeInTheDocument()

    const answer = await fetch('/api/workspaces/ws-casa/accounts', {
      body: '{}',
      method: 'POST',
    })
    expect(answer.status).toBe(403)
  })
})

describe('the statement', () => {
  test('maps each movement to the record of the block', () => {
    const [account] = casa(store.accounts)
    const month = financialMonth('2026-12', 1)
    const { lines, openingCents } = statementOfMonth('acc-joint', '2026-12')
    const records = statementRecordsOf({
      account: account!,
      accounts: store.accounts,
      cards: store.cards,
      lines,
      month,
      openingCents,
    })

    expect(records[0]).toMatchObject({
      amountCents: 0,
      balanceCents: openingCents,
      day: '2026-12-01',
      kind: 'opening',
      title: 'Saldo em 30/11/2026',
    })
    expect(records).toHaveLength(lines.length + 1)
    expect(records.find(({ kind }) => kind === 'transfer_out')).toMatchObject({
      counterpartAccount: expect.stringMatching(/Poupança da casa|Carteira/),
      entryId: null,
    })
    expect(
      records.find(
        ({ counterpartAccountType }) =>
          counterpartAccountType === 'credit_card',
      ),
    ).toMatchObject({
      counterpartAccount: expect.stringMatching(/Nubank da casa|Itaú Click/),
      entryId: expect.any(String),
      kind: 'settlement',
    })
  })

  test('AC-5: the opening line plus the movements is the current balance', async () => {
    const { lines, openingCents } = statementOfMonth('acc-joint', '2026-12')
    const closing = lines.reduce(
      (total, { amountCents }) => total + amountCents,
      openingCents,
    )
    renderApp('/accounts/acc-joint')
    await expect.poll(() => rows().length).toBe(lines.length + 1)

    expect(balanceIn(rows()[0]!)).toBe(money(openingCents))
    expect(balanceIn(rows().at(-1)!)).toBe(money(closing))
    expect(closing).toBe(balanceOf('acc-joint').balanceCents)
    await expect
      .element(page.getByRole('definition').first())
      .toHaveTextContent(money(closing))
  })

  test('the month of the address changes the movements and the opening line', async () => {
    const november = statementOfMonth('acc-joint', '2026-11')
    const december = statementOfMonth('acc-joint', '2026-12')
    const { router } = renderApp('/accounts/acc-joint')
    await expect.element(page.getByText('Saldo em 30/11/2026')).toBeVisible()

    await button('Mês anterior').click()
    await expect.element(page.getByText('Saldo em 31/10/2026')).toBeVisible()
    expect(router.state.location.href).toBe('/accounts/acc-joint?month=2026-11')
    await expect.poll(() => rows().length).toBe(november.lines.length + 1)
    expect(balanceIn(rows()[0]!)).toBe(money(november.openingCents))
    expect(balanceIn(rows().at(-1)!)).toBe(money(december.openingCents))
  })

  test('a transfer names the other account', async () => {
    const transfer = statementOfMonth('acc-savings', '2026-11').lines.find(
      ({ transaction }) => transaction.kind === 'transfer',
    )!.transaction
    renderApp('/accounts/acc-savings?month=2026-11')
    await expect
      .element(page.getByRole('row', { name: new RegExp(transfer.title) }))
      .toHaveTextContent('Conta conjunta')
  })

  test('an invoice payment names the card and leads to the invoice', async () => {
    const payment = statementOfMonth('acc-joint', '2026-12').lines.find(
      ({ transaction }) => transaction.kind === 'invoice_payment',
    )!.transaction
    const card = store.cards.find(({ id }) => id === payment.cardId)!
    const { router } = renderApp('/accounts/acc-joint')
    await button(payment.title).click()
    await expect
      .poll(() => router.state.location.href)
      .toBe(`/cards/${card.id}?invoice=${payment.invoiceMonth}`)
  })

  test('offers nothing to create or export', async () => {
    renderApp('/accounts/acc-joint')
    await expect.element(page.getByText('Saldo em 30/11/2026')).toBeVisible()
    for (const name of [/Novo ajuste/, /Exportar/])
      await expect.element(button(name)).not.toBeInTheDocument()
  })

  test('AC-18: shows the loading state and then the statement', async () => {
    const held = holdResponse()
    worker.use(http.get(statementPath, held.resolver))
    renderApp('/accounts/acc-joint')
    await expect
      .poll(() => document.querySelector('[aria-busy="true"]'))
      .not.toBeNull()
    held.release()
    await expect.element(page.getByText('Saldo em 30/11/2026')).toBeVisible()
  })

  test('offers a retry when it cannot be read', async () => {
    worker.use(http.get(statementPath, failure))
    renderApp('/accounts/acc-joint')
    await expect.element(button('Tentar novamente')).toBeVisible()
    worker.resetHandlers()
    await button('Tentar novamente').click()
    await expect.element(page.getByText('Saldo em 30/11/2026')).toBeVisible()
  })

  test('an unknown account says so and leads back', async () => {
    const { router } = renderApp('/accounts/acc-caio')
    await expect.element(page.getByText('Conta não encontrada')).toBeVisible()
    await page.getByRole('link', { name: 'Voltar para contas' }).click()
    await expect.element(tile('Conta conjunta')).toBeVisible()
    expect(router.state.location.pathname).toBe('/accounts')
  })
})
