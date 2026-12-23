import { http, HttpResponse } from 'msw/http'
import { describe, expect, test } from 'vitest'
import { page, userEvent } from 'vitest/browser'
import { worker } from '../mocks/browser.ts'
import { holdResponse } from './held-response.ts'
import { renderApp } from './render-app.tsx'

const empty = { pageCount: 1, records: [], total: 0 }
const failure = () => HttpResponse.json(null, { status: 500 })
const company = 'Moinho Santa Clara Ltda.'

describe('PageCompanies', () => {
  test('shows the loading state, then the companies with their sector', async () => {
    const held = holdResponse()
    worker.use(http.get('/api/companies', held.resolver))
    renderApp('/companies')
    await expect
      .element(page.getByLabelText('Carregando empresas').first())
      .toBeInTheDocument()
    held.release()
    await expect.element(page.getByText(company)).toBeVisible()
    await expect.element(page.getByText(/Indústria/).first()).toBeVisible()
  })

  test('shows the error, and the retry reads again', async () => {
    worker.use(http.get('/api/companies', failure, { once: true }))
    renderApp('/companies')
    await expect
      .element(page.getByText('Não foi possível listar as empresas'))
      .toBeVisible()
    await page.getByRole('button', { name: 'Tentar novamente' }).click()
    await expect.element(page.getByText(company)).toBeVisible()
  })

  test('shows the empty state', async () => {
    worker.use(http.get('/api/companies', () => HttpResponse.json(empty)))
    renderApp('/companies')
    await expect
      .element(page.getByText('Nenhuma empresa cadastrada.'))
      .toBeVisible()
  })

  test('searches the companies by name', async () => {
    renderApp('/companies')
    await expect.element(page.getByText(company)).toBeVisible()
    await page.getByRole('searchbox', { name: 'Buscar empresas' }).fill('trans')
    await userEvent.keyboard('{Enter}')
    await expect.element(page.getByText(company)).not.toBeInTheDocument()
    await expect
      .element(page.getByText('TransVale Logística S.A.'))
      .toBeVisible()
  })
})
