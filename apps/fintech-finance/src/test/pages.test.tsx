import { http, HttpResponse } from 'msw/http'
import { describe, expect, test } from 'vitest'
import { page } from 'vitest/browser'
import { worker } from '../mocks/browser.ts'
import { holdResponse } from './held-response.ts'
import { renderApp } from './render-app.tsx'

const empty = {
  counts: { all: 0, payable: 0, receivable: 0 },
  pageCount: 1,
  records: [],
  total: 0,
}
const failure = () => HttpResponse.json(null, { status: 500 })

describe('PageEntries', () => {
  const firstEntry = 'Infraestrutura de nuvem'
  const openFirst = () =>
    page.getByRole('button', { name: `Abrir ${firstEntry}` })

  test('shows the loading state, then the balances and the entries', async () => {
    const list = holdResponse()
    const summary = holdResponse()
    worker.use(
      http.get('/api/entries', list.resolver),
      http.get('/api/entries/summary', summary.resolver),
    )
    renderApp('/entries')
    await expect
      .element(page.getByText('Carregando lançamentos').first())
      .toBeInTheDocument()
    await expect
      .element(page.getByRole('list', { name: 'Resumo financeiro' }))
      .not.toBeInTheDocument()
    list.release()
    summary.release()
    await expect.element(page.getByText(firstEntry)).toBeVisible()
    await expect.element(page.getByText('Saldo inicial')).toBeVisible()
    await expect
      .element(page.getByText('Contrato', { exact: true }).first())
      .toBeVisible()
  })

  test('shows the error of the list, and the retry reads again', async () => {
    worker.use(http.get('/api/entries', failure, { once: true }))
    renderApp('/entries')
    await expect
      .element(page.getByText('Não foi possível listar os lançamentos'))
      .toBeVisible()
    await page.getByRole('button', { name: 'Tentar novamente' }).click()
    await expect.element(page.getByText(firstEntry)).toBeVisible()
  })

  test('shows the error of the balances, and the retry reads again', async () => {
    worker.use(http.get('/api/entries/summary', failure, { once: true }))
    renderApp('/entries')
    await expect.element(page.getByText(firstEntry)).toBeVisible()
    await page.getByRole('button', { name: 'Recarregar saldos' }).click()
    await expect.element(page.getByText('Saldo inicial')).toBeVisible()
  })

  test('shows the empty state', async () => {
    worker.use(http.get('/api/entries', () => HttpResponse.json(empty)))
    renderApp('/entries')
    await expect
      .element(page.getByText('Nenhum lançamento ainda.'))
      .toBeVisible()
  })

  test('opens the preview of an entry from its row, and Fechar closes it', async () => {
    renderApp('/entries')
    await expect
      .element(page.getByRole('heading', { name: 'Lançamentos' }))
      .toBeVisible()
    await expect.element(page.getByText(firstEntry)).toBeVisible()
    await openFirst().click()
    const preview = page.getByRole('dialog', { name: firstEntry })
    await expect.element(preview).toBeVisible()
    await page.getByRole('button', { name: 'Fechar' }).click()
    await expect.element(page.getByRole('dialog')).not.toBeInTheDocument()
  })

  test('pays an entry from its preview, which then offers no payment', async () => {
    renderApp('/entries')
    await openFirst().click()
    const preview = page.getByRole('dialog', { name: firstEntry })
    await preview.getByRole('button', { name: 'Mais ações' }).click()
    await page.getByRole('menuitem', { name: 'Quitar' }).click()
    await expect.element(preview.getByText('Pago').first()).toBeVisible()
    await expect
      .element(preview.getByRole('button', { name: 'Mais ações' }))
      .not.toBeInTheDocument()
  })

  test('says that a payment was not saved', async () => {
    worker.use(http.patch('/api/entries/:id', failure))
    renderApp('/entries')
    await openFirst().click()
    const preview = page.getByRole('dialog', { name: firstEntry })
    await preview.getByRole('button', { name: 'Mais ações' }).click()
    await page.getByRole('menuitem', { name: 'Quitar' }).click()
    await page.getByRole('button', { name: 'Fechar' }).click()
    await expect
      .element(page.getByRole('alert'))
      .toHaveTextContent('Não foi possível salvar a mudança')
  })

  async function fillNewEntry() {
    await page.getByRole('button', { name: 'Novo lançamento' }).click()
    const dialog = page.getByRole('dialog')
    await dialog
      .getByRole('textbox', { name: 'Descrição' })
      .fill('Mensalidade da Nimbus')
    await dialog.getByRole('textbox', { name: 'Valor' }).fill('1500')
    await dialog.getByRole('button', { name: 'Avançar' }).click()
    await dialog.getByRole('combobox', { name: /^Cliente/ }).click()
    await page.getByRole('option', { name: 'Nimbus Educação' }).click()
    await dialog.getByRole('combobox', { name: /^Categoria/ }).click()
    await page.getByRole('option', { name: 'Assinaturas' }).click()
    await dialog.getByRole('button', { name: 'Criar receita' }).click()
    return dialog
  }

  test('creates an entry and shows it in the list', async () => {
    renderApp('/entries')
    await expect.element(page.getByText(firstEntry)).toBeVisible()
    const dialog = await fillNewEntry()
    await expect.element(dialog).not.toBeInTheDocument()
    await expect.element(page.getByText('Mensalidade da Nimbus')).toBeVisible()
  })

  test('keeps the dialog open and says that the entry was not created', async () => {
    worker.use(http.post('/api/entries', failure))
    renderApp('/entries')
    const dialog = await fillNewEntry()
    await expect
      .element(dialog)
      .toHaveTextContent('Não foi possível criar o lançamento. Tente de novo.')
  })
})
