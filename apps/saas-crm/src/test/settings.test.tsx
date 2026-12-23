import { http, HttpResponse } from 'msw/http'
import { describe, expect, test } from 'vitest'
import { page } from 'vitest/browser'
import { worker } from '../mocks/browser.ts'
import { store } from '../mocks/store.ts'
import { holdResponse } from './held-response.ts'
import { renderApp } from './render-app.tsx'

const failure = () => HttpResponse.json(null, { status: 500 })
const name = () => page.getByRole('textbox', { name: 'Nome do workspace' })
const saveWorkspace = () =>
  page.getByRole('button', { name: 'Salvar workspace' })
const savePreferences = () =>
  page.getByRole('button', { name: 'Salvar preferências' })

describe('PageSettings', () => {
  test('shows the loading state, then the settings', async () => {
    const held = holdResponse()
    worker.use(http.get('/api/settings', held.resolver))
    renderApp('/settings')
    await expect
      .element(page.getByLabelText('Carregando configurações'))
      .toBeInTheDocument()
    held.release()
    await expect.element(name()).toHaveValue('Studio Risine')
  })

  test('shows the error, and the retry reads again', async () => {
    worker.use(http.get('/api/settings', failure, { once: true }))
    renderApp('/settings')
    await expect
      .element(page.getByText('Não foi possível carregar as configurações'))
      .toBeVisible()
    await page.getByRole('button', { name: 'Tentar novamente' }).click()
    await expect.element(name()).toHaveValue('Studio Risine')
  })

  test('saves one section, which then has nothing to save', async () => {
    renderApp('/settings')
    await expect.element(saveWorkspace()).toBeDisabled()
    await name().fill('Risine CRM')
    await expect.element(savePreferences()).toBeDisabled()
    await saveWorkspace().click()
    await expect.poll(() => store.settings.details.name).toBe('Risine CRM')
    await expect.element(saveWorkspace()).toBeDisabled()
  })

  test('saves the preferences', async () => {
    renderApp('/settings')
    await page.getByRole('switch', { name: 'Resumo semanal' }).click()
    await savePreferences().click()
    await expect.poll(() => store.settings.preferences.weeklyDigest).toBe(false)
  })

  test('says that a change was not saved, and keeps it to try again', async () => {
    worker.use(http.patch('/api/settings', failure))
    renderApp('/settings')
    await name().fill('Risine CRM')
    await saveWorkspace().click()
    await expect
      .element(page.getByRole('alert'))
      .toHaveTextContent('Não foi possível salvar a mudança')
    await expect.element(name()).toHaveValue('Risine CRM')
    await expect.element(saveWorkspace()).toBeEnabled()
  })
})
