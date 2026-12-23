import { http, HttpResponse } from 'msw/http'
import { describe, expect, test } from 'vitest'
import { page, userEvent } from 'vitest/browser'
import { worker } from '../mocks/browser.ts'
import { store } from '../mocks/store.ts'
import { holdResponse } from './held-response.ts'
import { renderApp } from './render-app.tsx'

const failure = () => HttpResponse.json(null, { status: 500 })
const entry = 'Ligação com o contador'
const endOfEntry = () =>
  store.entries.find(({ id }) => id === 'ligacao-contador')?.end

async function postponeTheEnd() {
  await expect.element(page.getByText(entry).first()).toBeVisible()
  const handle = document.querySelector<HTMLElement>(
    '[data-calendar-item-id="ligacao-contador"] [data-calendar-item-drag-handle]',
  )
  handle?.focus()
  await userEvent.keyboard('{Shift>}{ArrowDown}{/Shift}')
}

describe('PageCalendar', () => {
  test('shows the loading state, then the week of the records', async () => {
    const held = holdResponse()
    worker.use(http.get('/api/calendar/entries', held.resolver))
    renderApp('/calendar')
    await expect
      .element(page.getByLabelText('Carregando compromissos').first())
      .toBeInTheDocument()
    held.release()
    await expect.element(page.getByText(entry).first()).toBeVisible()
  })

  test('shows the error, and the retry reads again', async () => {
    worker.use(http.get('/api/calendar/entries', failure, { once: true }))
    renderApp('/calendar')
    await expect
      .element(page.getByText('Não foi possível carregar a agenda'))
      .toBeVisible()
    await page.getByRole('button', { name: 'Tentar novamente' }).click()
    await expect.element(page.getByText(entry).first()).toBeVisible()
  })

  test('shows the empty state in the table', async () => {
    worker.use(http.get('/api/calendar/entries', () => HttpResponse.json([])))
    renderApp('/calendar')
    await page.getByRole('button', { name: 'Visualização' }).click()
    await page.getByRole('menuitemradio', { name: 'Tabela' }).click()
    await expect
      .element(page.getByText('Nada na agenda neste período.'))
      .toBeVisible()
  })

  test('reads the window of the next period', async () => {
    renderApp('/calendar')
    await expect.element(page.getByText(entry).first()).toBeVisible()
    await page.getByRole('button', { name: 'Próximo período' }).click()
    await expect
      .element(page.getByText('Reunião de planejamento de 2027').first())
      .toBeVisible()
    await expect.element(page.getByText(entry)).not.toBeInTheDocument()
  })

  test('saves a rescheduled entry', async () => {
    renderApp('/calendar')
    const before = endOfEntry()
    await postponeTheEnd()
    await expect.poll(endOfEntry).not.toBe(before)
  })

  test('says that a change was not saved', async () => {
    worker.use(http.patch('/api/calendar/entries/:id', failure))
    renderApp('/calendar')
    await postponeTheEnd()
    await expect
      .element(page.getByRole('alert'))
      .toHaveTextContent('Não foi possível salvar a mudança')
  })
})
