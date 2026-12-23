import { http, HttpResponse } from 'msw/http'
import { describe, expect, test } from 'vitest'
import { page, userEvent } from 'vitest/browser'
import { worker } from '../mocks/browser.ts'
import { store } from '../mocks/store.ts'
import { holdResponse } from './held-response.ts'
import { renderApp } from './render-app.tsx'

const empty = { pageCount: 1, records: [], total: 0 }
const failure = () => HttpResponse.json(null, { status: 500 })
const breadcrumb = () =>
  page.getByRole('navigation', { name: 'Trilha de navegação' })
const heading = (name: string) => page.getByRole('heading', { level: 1, name })

describe('PageContacts', () => {
  test('shows the loading state, then the contacts', async () => {
    const held = holdResponse()
    worker.use(http.get('/api/contacts', held.resolver))
    renderApp('/contacts')
    await expect
      .element(page.getByLabelText('Carregando contatos').first())
      .toBeInTheDocument()
    held.release()
    await expect.element(page.getByText('Helena Prado')).toBeVisible()
  })

  test('shows the error, and the retry reads again', async () => {
    worker.use(http.get('/api/contacts', failure, { once: true }))
    renderApp('/contacts')
    await expect
      .element(page.getByText('Não foi possível listar os contatos'))
      .toBeVisible()
    await page.getByRole('button', { name: 'Tentar novamente' }).click()
    await expect.element(page.getByText('Helena Prado')).toBeVisible()
  })

  test('shows the empty state', async () => {
    worker.use(http.get('/api/contacts', () => HttpResponse.json(empty)))
    renderApp('/contacts')
    await expect
      .element(page.getByText('Nenhum contato cadastrado.'))
      .toBeVisible()
  })

  test('a row leads to the contact, and the breadcrumb leads back', async () => {
    const { router } = renderApp('/contacts')
    await page.getByRole('button', { name: 'Abrir Helena Prado' }).click()
    await expect.element(heading('Helena Prado')).toBeVisible()
    expect(router.state.location.pathname).toBe('/contacts/person-101')

    await breadcrumb().getByRole('link', { name: 'Contatos' }).click()
    await expect.element(heading('Contatos')).toBeVisible()
    expect(router.state.location.pathname).toBe('/contacts')
  })
})

describe('PageContact', () => {
  test('shows the loading state, then the contact', async () => {
    const held = holdResponse()
    worker.use(http.get('/api/contacts/:id', held.resolver))
    renderApp('/contacts/person-101')
    await expect
      .element(page.getByLabelText('Carregando contato'))
      .toBeInTheDocument()
    held.release()
    await expect.element(heading('Helena Prado')).toBeVisible()
    await expect
      .element(page.getByRole('textbox', { name: 'E-mail' }))
      .toHaveValue('helena.prado@gmail.com')
  })

  test('shows the error, and the retry reads again', async () => {
    worker.use(http.get('/api/contacts/:id', failure, { once: true }))
    renderApp('/contacts/person-101')
    await expect
      .element(heading('Não foi possível carregar o contato'))
      .toBeVisible()
    await page.getByRole('button', { name: 'Tentar novamente' }).click()
    await expect.element(heading('Helena Prado')).toBeVisible()
  })

  test('says that an unknown contact was not found, with a way back', async () => {
    renderApp('/contacts/nobody')
    await expect.element(heading('Contato não encontrado')).toBeVisible()
    await page.getByRole('link', { name: 'Voltar para contatos' }).click()
    await expect.element(heading('Contatos')).toBeVisible()
  })

  test('saves a changed property', async () => {
    renderApp('/contacts/person-103')
    await page.getByRole('button', { name: 'Não informado' }).click()
    await userEvent.fill(
      page.getByRole('textbox', { name: 'Telefone' }),
      '(11) 90000-1234',
    )
    await userEvent.keyboard('{Enter}')
    await expect
      .poll(() => store.contacts.find(({ id }) => id === 'person-103')?.phone)
      .toBe('(11) 90000-1234')
    await expect
      .element(page.getByRole('textbox', { name: 'Telefone' }))
      .toHaveValue('(11) 90000-1234')
  })

  test('says that a change was not saved', async () => {
    worker.use(http.patch('/api/contacts/:id', failure))
    renderApp('/contacts/person-103')
    await page.getByRole('button', { name: 'Não informado' }).click()
    await userEvent.fill(
      page.getByRole('textbox', { name: 'Telefone' }),
      '(11) 90000-1234',
    )
    await userEvent.keyboard('{Enter}')
    await expect
      .element(page.getByRole('alert'))
      .toHaveTextContent('Não foi possível salvar a mudança')
  })
})
