import { http, HttpResponse } from 'msw/http'
import { describe, expect, onTestFinished, test } from 'vitest'
import { page, userEvent } from 'vitest/browser'
import { worker } from '../mocks/browser.ts'
import { holdResponse } from './held-response.ts'
import { renderApp } from './render-app.tsx'

const emptyInbox = {
  counts: { all: 0 },
  pageCount: 1,
  records: [],
  total: 0,
}
const emptyMatters = {
  counts: { all: 0, lawsuit: 0, matter: 0 },
  pageCount: 1,
  records: [],
  total: 0,
}
const failure = () => HttpResponse.json(null, { status: 500 })
const retry = () => page.getByRole('button', { name: 'Tentar novamente' })

/** The bodies of the `PATCH` requests to `path` since the call. */
function writesTo(path: string) {
  const bodies: unknown[] = []
  const record = ({ request }: { request: Request }) => {
    const url = new URL(request.url)
    if (request.method !== 'PATCH' || url.pathname !== path) return
    void request
      .clone()
      .json()
      .then((body) => bodies.push(body))
  }
  worker.events.on('request:start', record)
  onTestFinished(() => {
    worker.events.removeListener('request:start', record)
  })
  return bodies
}

describe('PageInbox', () => {
  const firstEntry = () =>
    page
      .getByText('Revisar minuta do contrato social da Padaria Trigo Bom')
      .first()

  test('shows the loading state, then the entries', async () => {
    const held = holdResponse()
    worker.use(http.get('/api/inbox', held.resolver))
    renderApp('/inbox')
    await expect
      .element(page.getByText('Carregando entradas').first())
      .toBeInTheDocument()
    held.release()
    await expect.element(firstEntry()).toBeVisible()
  })

  test('shows the error, and the retry reads again', async () => {
    worker.use(http.get('/api/inbox', failure, { once: true }))
    renderApp('/inbox')
    await expect
      .element(page.getByText('Não foi possível carregar a caixa de entrada'))
      .toBeVisible()
    await retry().click()
    await expect.element(firstEntry()).toBeVisible()
  })

  test('reads the indicators again after they fail', async () => {
    worker.use(http.get('/api/inbox/summary', failure, { once: true }))
    renderApp('/inbox')
    await page.getByRole('button', { name: 'Recarregar indicadores' }).click()
    await expect
      .element(page.getByRole('list', { name: 'Resumo' }))
      .toBeVisible()
  })

  test('shows the empty state', async () => {
    worker.use(http.get('/api/inbox', () => HttpResponse.json(emptyInbox)))
    renderApp('/inbox')
    await expect
      .element(page.getByText('Nenhuma entrada na sua caixa de entrada.'))
      .toBeVisible()
  })

  test('names the page for screen readers and shows the indicators over the entries', async () => {
    renderApp('/inbox')
    await expect
      .element(
        page.getByRole('heading', { level: 1, name: 'Caixa de entrada' }),
      )
      .toHaveClass('sr-only')
    await expect
      .element(page.getByRole('list', { name: 'Resumo' }))
      .toBeVisible()
    const fatal = page.getByRole('region', { name: 'Prazos fatais' })
    await expect.element(fatal).toHaveAttribute('data-compact')
    await expect.element(fatal.getByText(/Alta de/)).toBeInTheDocument()
    await expect.element(fatal.getByText('vs. semana anterior')).toBeVisible()
    const atRisk = page.getByRole('region', { name: 'Prazos em risco' })
    await expect.element(atRisk.getByText(/Queda de/)).toBeInTheDocument()
    await expect.element(firstEntry()).toBeVisible()
  })

  test('marks an entry as read and counts it out of the unread ones', async () => {
    renderApp('/inbox')
    const unread = page.getByRole('region', { exact: true, name: 'Não lidas' })
    await expect.element(unread).toHaveTextContent(/^8/)
    await page
      .getByRole('button', {
        name: 'Marcar Revisar minuta do contrato social da Padaria Trigo Bom como lida',
      })
      .click()
    await expect.element(unread).toHaveTextContent(/^7/)
  })

  test('says that an entry was not marked', async () => {
    worker.use(http.patch('/api/inbox', failure))
    renderApp('/inbox')
    await page
      .getByRole('button', {
        name: 'Marcar Revisar minuta do contrato social da Padaria Trigo Bom como lida',
      })
      .click()
    await expect
      .element(page.getByRole('alert'))
      .toHaveTextContent('Não foi possível marcar a entrada. Tente de novo.')
  })
})

describe('PageMatters', () => {
  const firstMatter = 'Ação de cobrança contra fornecedor de farinha'
  const lawsuit = 'Reclamação trabalhista de ex-motorista'

  test('shows the loading state, then the matters', async () => {
    const held = holdResponse()
    worker.use(http.get('/api/matters', held.resolver))
    renderApp('/matters')
    await expect
      .element(page.getByText('Carregando processos').first())
      .toBeInTheDocument()
    held.release()
    await expect.element(page.getByText(firstMatter)).toBeVisible()
  })

  test('shows the error, and the retry reads again', async () => {
    worker.use(http.get('/api/matters', failure, { once: true }))
    renderApp('/matters')
    await expect
      .element(page.getByText('Não foi possível carregar os processos'))
      .toBeVisible()
    await retry().click()
    await expect.element(page.getByText(firstMatter)).toBeVisible()
  })

  test('shows the empty state', async () => {
    worker.use(http.get('/api/matters', () => HttpResponse.json(emptyMatters)))
    renderApp('/matters')
    await expect.element(page.getByText('Nenhum processo ainda.')).toBeVisible()
  })

  test('opens the quick view of a matter from its row, and Escape closes it', async () => {
    renderApp('/matters')
    await expect
      .element(page.getByRole('heading', { name: 'Processos' }))
      .toBeVisible()
    await expect.element(page.getByText(firstMatter)).toBeVisible()
    const row = page.getByText(firstMatter).element().closest('tr')
    const trigger = row?.querySelector('button')
    if (!trigger) throw new Error('The matter row has no open trigger')
    await userEvent.click(trigger)
    const dialog = page.getByRole('dialog')
    await expect.element(dialog.getByText(firstMatter)).toBeVisible()
    await userEvent.keyboard('{Escape}')
    await expect.element(dialog).not.toBeInTheDocument()
  })

  test('drops a move to a phase of the other kind, and saves one of its own', async () => {
    const writes = writesTo('/api/matters')
    renderApp('/matters')
    await expect.element(page.getByText(firstMatter)).toBeVisible()
    await page.getByRole('button', { name: 'Exibição' }).click()
    await page.getByRole('menuitemradio', { name: 'Kanban' }).click()
    await userEvent.keyboard('{Escape}')

    const overlay = () =>
      document.querySelector('[data-dnd-overlay]')?.innerHTML
    const cardIn = (phase: string) =>
      page
        .getByRole('region', { name: phase })
        .getByRole('button', { name: `Mover card ${lawsuit}` })
    const move = async (key: 'ArrowLeft' | 'ArrowRight', over: string) => {
      const handle = cardIn('Petição inicial')
      await expect.element(handle).toBeInTheDocument()
      ;(handle.element() as HTMLElement).focus()
      await userEvent.keyboard('[Space]')
      await expect.poll(overlay).toBeTruthy()
      await userEvent.keyboard(`[${key}]`)
      await expect.element(cardIn(over)).toBeInTheDocument()
      await userEvent.keyboard('[Space]')
      await expect.poll(overlay).toBe('')
    }
    await move('ArrowLeft', 'Negociação')
    await expect.element(cardIn('Negociação')).not.toBeInTheDocument()
    await move('ArrowRight', 'Instrução')

    await expect
      .poll(() => writes)
      .toEqual([{ ids: ['proc-502'], values: { phaseId: 'instrucao' } }])
  })

  const startNew = async (kind: 'Caso' | 'Processo') => {
    await page.getByRole('button', { name: 'Novo processo ou caso' }).click()
    await page.getByRole('menuitem', { name: kind }).click()
  }

  test('creates a lawsuit and shows it in the list', async () => {
    renderApp('/matters')
    await expect.element(page.getByText(firstMatter)).toBeVisible()
    await startNew('Processo')
    const dialog = page.getByRole('dialog')
    await dialog.getByRole('textbox').first().fill('Ação de despejo da loja')
    await dialog.getByRole('button', { name: 'Criar processo' }).click()
    await expect.element(dialog).not.toBeInTheDocument()
    await expect
      .element(page.getByText('Ação de despejo da loja'))
      .toBeVisible()
  })

  test('creates a case, with the words and the kind of a case', async () => {
    const bodies: unknown[] = []
    worker.events.on('request:start', async ({ request }) => {
      if (request.method === 'POST') bodies.push(await request.clone().json())
    })
    renderApp('/matters')
    await expect.element(page.getByText(firstMatter)).toBeVisible()
    await startNew('Caso')
    const dialog = page.getByRole('dialog')
    await dialog.getByRole('textbox').first().fill('Revisão do contrato social')
    await dialog.getByRole('button', { name: 'Criar caso' }).click()
    await expect.element(dialog).not.toBeInTheDocument()
    await expect
      .element(page.getByText('Revisão do contrato social'))
      .toBeVisible()
    expect(bodies).toMatchObject([{ kind: 'matter' }])
  })

  test('keeps the dialog open and says that the lawsuit was not created', async () => {
    worker.use(http.post('/api/matters', failure))
    renderApp('/matters')
    await startNew('Processo')
    const dialog = page.getByRole('dialog')
    await dialog.getByRole('textbox').first().fill('Ação de despejo da loja')
    await dialog.getByRole('button', { name: 'Criar processo' }).click()
    await expect
      .element(dialog)
      .toHaveTextContent('Não foi possível criar o processo. Tente de novo.')
  })
})
