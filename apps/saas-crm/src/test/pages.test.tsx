import { http, HttpResponse } from 'msw/http'
import { describe, expect, test } from 'vitest'
import { page } from 'vitest/browser'
import { worker } from '../mocks/browser.ts'
import { holdResponse } from './held-response.ts'
import { renderApp } from './render-app.tsx'

const empty = { pageCount: 1, records: [], total: 0 }
const failure = () => HttpResponse.json(null, { status: 500 })

describe('PageTasks', () => {
  const firstTask = 'Corrigir o erro do checkout na página de preços'

  test('shows the loading state, then the tasks', async () => {
    const held = holdResponse()
    worker.use(http.get('/api/tasks', held.resolver))
    renderApp('/tasks')
    await expect
      .element(page.getByLabelText('Carregando tarefas').first())
      .toBeInTheDocument()
    held.release()
    await expect.element(page.getByText(firstTask)).toBeVisible()
  })

  test('shows the error, and the retry reads again', async () => {
    worker.use(http.get('/api/tasks', failure, { once: true }))
    renderApp('/tasks')
    await expect
      .element(page.getByText('Não foi possível carregar as tarefas'))
      .toBeVisible()
    await page.getByRole('button', { name: 'Tentar novamente' }).click()
    await expect.element(page.getByText(firstTask)).toBeVisible()
  })

  test('shows the empty state', async () => {
    worker.use(http.get('/api/tasks', () => HttpResponse.json(empty)))
    renderApp('/tasks')
    await expect.element(page.getByText('Nenhuma tarefa ainda.')).toBeVisible()
  })

  test('creates a task and shows it in the list', async () => {
    renderApp('/tasks')
    await expect.element(page.getByText(firstTask)).toBeVisible()
    await page.getByRole('button', { name: 'Nova tarefa' }).click()
    const dialog = page.getByRole('dialog')
    await dialog
      .getByLabelText('Título da tarefa')
      .fill('Aaa ligar para a Dana')
    await dialog.getByRole('button', { name: 'Criar tarefa' }).click()
    await expect.element(dialog).not.toBeInTheDocument()

    await expect
      .element(page.getByText('Aaa ligar para a Dana'))
      .toBeInTheDocument()
  })

  test('keeps the dialog open and says that the task was not created', async () => {
    worker.use(http.post('/api/tasks', failure))
    renderApp('/tasks')
    await page.getByRole('button', { name: 'Nova tarefa' }).click()
    const dialog = page.getByRole('dialog')
    await dialog.getByLabelText('Título da tarefa').fill('Ligar para a Dana')
    await dialog.getByRole('button', { name: 'Criar tarefa' }).click()
    await expect
      .element(dialog)
      .toHaveTextContent('Não foi possível criar a tarefa. Tente de novo.')
  })

  test('says that a change was not saved', async () => {
    worker.use(http.patch('/api/tasks', failure))
    renderApp('/tasks')
    await page.getByRole('checkbox').nth(1).click()
    await page.getByRole('button', { name: 'Concluir' }).click()
    await expect
      .element(page.getByRole('alert'))
      .toHaveTextContent('Não foi possível salvar a mudança')
  })
})
