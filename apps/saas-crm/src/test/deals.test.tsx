import { http, HttpResponse } from 'msw/http'
import { describe, expect, test } from 'vitest'
import { page, userEvent } from 'vitest/browser'
import { worker } from '../mocks/browser.ts'
import { store } from '../mocks/store.ts'
import { holdResponse } from './held-response.ts'
import { renderApp } from './render-app.tsx'

const empty = { pageCount: 1, records: [], total: 0 }
const failure = () => HttpResponse.json(null, { status: 500 })

describe('PageDeals', () => {
  const firstDeal = 'Implantação de ERP na Padaria Pão Dourado'

  // The board keeps a hidden copy of its cards, which a role query leaves out.
  const card = (title: string) =>
    page.getByRole('button', { name: `Abrir ${title}` })

  const createDeal = async (title: string) => {
    const dialog = page.getByRole('dialog')
    await dialog.getByLabelText('Título', { exact: true }).fill(title)
    await dialog.getByRole('button', { name: 'Criar negócio' }).click()
    return dialog
  }

  test('shows the loading state, then the deals', async () => {
    const held = holdResponse()
    worker.use(http.get('/api/deals', held.resolver))
    renderApp('/deals')
    await expect
      .element(page.getByLabelText('Carregando negócios').first())
      .toBeInTheDocument()
    held.release()
    await expect.element(card(firstDeal)).toBeVisible()
  })

  test('shows the error, and the retry reads again', async () => {
    worker.use(http.get('/api/deals', failure, { once: true }))
    renderApp('/deals')
    await expect
      .element(page.getByText('Não foi possível listar os negócios'))
      .toBeVisible()
    await page.getByRole('button', { name: 'Tentar novamente' }).click()
    await expect.element(card(firstDeal)).toBeVisible()
  })

  test('shows every stage empty', async () => {
    worker.use(http.get('/api/deals', () => HttpResponse.json(empty)))
    renderApp('/deals')
    // The board also mounts a hidden narrow-screen copy, first in the DOM.
    await expect
      .element(page.getByText('Nenhum negócio nesta etapa.').last())
      .toBeVisible()
    await expect.element(card(firstDeal)).not.toBeInTheDocument()
  })

  test('creates a deal and shows it on the board', async () => {
    renderApp('/deals')
    await expect.element(card(firstDeal)).toBeVisible()
    await page
      .getByRole('button', { exact: true, name: 'Novo negócio' })
      .click()
    const dialog = await createDeal('Contrato da Oficina Central')
    await expect.element(dialog).not.toBeInTheDocument()

    await expect.element(card('Contrato da Oficina Central')).toBeVisible()
    expect(store.deals[0]?.stageId).toBe('novo')
  })

  test('creates a deal in the stage of the column that asked for it', async () => {
    renderApp('/deals')
    await expect.element(card(firstDeal)).toBeVisible()
    await page
      .getByRole('button', { name: 'Novo negócio em Proposta enviada' })
      .click()
    const dialog = await createDeal('Contrato da Oficina Central')
    await expect.element(dialog).not.toBeInTheDocument()
    expect(store.deals[0]?.stageId).toBe('proposta')
  })

  test('each opening of the dialog starts on the stage that asked for it', async () => {
    renderApp('/deals')
    await expect.element(card(firstDeal)).toBeVisible()
    const stage = page.getByRole('dialog').getByRole('combobox', {
      name: 'Etapa',
    })
    await page
      .getByRole('button', { name: 'Novo negócio em Proposta enviada' })
      .click()
    await expect.element(stage).toHaveTextContent('Proposta enviada')
    await stage.click()
    await page.getByRole('option', { name: 'Negociação' }).click()
    await expect.element(stage).toHaveTextContent('Negociação')
    await page.getByRole('button', { name: 'Cancelar' }).click()
    await expect.element(page.getByRole('dialog')).not.toBeInTheDocument()

    await page
      .getByRole('button', { exact: true, name: 'Novo negócio' })
      .click()
    await expect.element(stage).toHaveTextContent('Novo contato')
  })

  test('keeps the dialog open and says that the deal was not created', async () => {
    worker.use(http.post('/api/deals', failure))
    renderApp('/deals')
    await page
      .getByRole('button', { exact: true, name: 'Novo negócio' })
      .click()
    const dialog = await createDeal('Contrato da Oficina Central')
    await expect
      .element(dialog.getByText('Não foi possível criar o negócio'))
      .toBeVisible()
  })

  test('saves the stage chosen for a deal in the table', async () => {
    renderApp('/deals')
    await expect.element(card(firstDeal)).toBeVisible()
    await page.getByRole('button', { name: /Exibição/ }).click()
    await page.getByRole('menuitemradio', { name: 'Tabela' }).click()
    await userEvent.keyboard('{Escape}')
    await page
      .getByRole('row', { name: new RegExp(firstDeal) })
      .getByRole('combobox', { name: /Etapa/ })
      .click()
    await page.getByRole('option', { name: 'Negociação' }).click()
    await expect
      .poll(() => store.deals.find(({ id }) => id === 'lead-201')?.stageId)
      .toBe('negociacao')
  })

  test('opens the quick view of a deal and closes it', async () => {
    renderApp('/deals')
    await card(firstDeal).click()
    const dialog = page.getByRole('dialog')
    await expect.element(dialog.getByText(firstDeal)).toBeVisible()
    await userEvent.keyboard('{Escape}')
    await expect.element(dialog).not.toBeInTheDocument()
  })
})
