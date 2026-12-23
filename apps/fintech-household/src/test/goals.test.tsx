import { http, HttpResponse } from 'msw/http'
import { describe, expect, test } from 'vitest'
import { page } from 'vitest/browser'
import { worker } from '../mocks/browser.ts'
import { store } from '../mocks/store.ts'
import { holdResponse } from './held-response.ts'
import { renderApp } from './render-app.tsx'

const goalsPath = '/api/workspaces/:workspaceId/goals'
const viewer = { personId: 'lucia', workspaceId: 'ws-casa' }
const helena = { personId: 'helena', workspaceId: 'ws-helena' }

const button = (name: string | RegExp) => page.getByRole('button', { name })
const dialog = () => page.getByRole('dialog')
const confirmation = () => page.getByRole('alertdialog')
const goal = (name: string) => page.getByRole('article', { name })
const contributions = () => page.getByRole('list', { name: 'Aportes' })

const goalOf = (id: string) => store.goals.find((item) => item.id === id)

const save = async (name: string, amount: string) => {
  await button(`Guardar em ${name}`).click()
  await dialog().getByRole('textbox', { name: 'Valor' }).fill(amount)
  await dialog().getByRole('button', { name: 'Guardar' }).click()
}

describe('reading the goals', () => {
  test('AC-18: shows the loading state and then the goals', async () => {
    const held = holdResponse()
    worker.use(http.get(goalsPath, held.resolver))
    renderApp('/goals')
    await expect
      .element(page.getByRole('status', { name: 'Carregando metas' }))
      .toHaveAttribute('aria-busy', 'true')
    held.release()
    await expect.element(goal('Reserva de emergência')).toBeVisible()
  })

  test('AC-18: offers a retry when they cannot be read', async () => {
    worker.use(
      http.get(goalsPath, () => HttpResponse.json(null, { status: 500 })),
    )
    renderApp('/goals')
    await expect.element(button('Tentar novamente')).toBeVisible()
    worker.resetHandlers()
    await button('Tentar novamente').click()
    await expect.element(goal('Reserva de emergência')).toBeVisible()
  })

  test('AC-18: invites to create the first goal', async () => {
    store.goals = []
    renderApp('/goals')
    await button('Criar a primeira meta').click()
    await expect
      .element(dialog().getByRole('textbox', { name: 'Nome da meta' }))
      .toBeVisible()
  })

  test('AC-12: tells what is saved and how much per month reaches it', async () => {
    renderApp('/goals')
    const reserve = goal('Reserva de emergência')
    await expect.element(reserve).toHaveTextContent('Em andamento')
    await expect
      .element(reserve)
      .toHaveTextContent(/R\$\s6\.000,00guardados de R\$\s20\.000,00/)
    await expect
      .element(reserve)
      .toHaveTextContent(
        /Guarde R\$\s1\.166,67 por mês para chegar até 31\/12\/2027\./,
      )
    await expect
      .element(goal('Viagem para Salvador'))
      .toHaveTextContent(
        /Guarde R\$\s926,22 por mês para chegar até 10\/07\/2027\./,
      )
  })

  test('AC-12: a late goal says what is left', async () => {
    renderApp('/goals', { session: helena })
    const camera = goal('Câmera nova')
    await expect.element(camera).toHaveTextContent('Atrasada')
    await expect.element(camera).toHaveTextContent(/faltam R\$\s400,00/)
    await expect.element(camera).not.toHaveTextContent('por mês')
  })

  test('puts the reached goals at the end', async () => {
    renderApp('/goals')
    await expect
      .element(goal('Máquina de lavar'))
      .toHaveTextContent('Alcançada')
    const names = page
      .getByRole('heading', { level: 2 })
      .elements()
      .map((heading) => heading.textContent)
    expect(names).toEqual([
      'Viagem para Salvador',
      'Reserva de emergência',
      'Máquina de lavar',
    ])
  })

  test('lists the contributions with who, the account and where they came from', async () => {
    renderApp('/goals')
    await button('Ver aportes de Viagem para Salvador').click()
    await expect
      .element(contributions())
      .toHaveTextContent(
        /R\$\s216,49 em 03\/11\/2026Helena Souza · Poupança da casaFeito no fechamento de outubro de 2026/,
      )
    await expect
      .element(contributions())
      .toHaveTextContent(/R\$\s300,00 em 15\/10\/2026Caio Lima/)
    await expect.element(button(/em 03\/11\/2026$/)).not.toBeInTheDocument()
    await expect.element(button(/em 15\/11\/2026$/)).toBeVisible()
  })
})

describe('writing the goals', () => {
  test('creates a goal', async () => {
    renderApp('/goals')
    await button('Nova meta').click()
    await dialog()
      .getByRole('textbox', { name: 'Nome da meta' })
      .fill('Reforma da cozinha')
    await dialog().getByRole('textbox', { name: 'Valor alvo' }).fill('1200')
    await dialog().getByRole('button', { name: 'Criar meta' }).click()
    await expect
      .element(goal('Reforma da cozinha'))
      .toHaveTextContent(
        /Guarde R\$\s100,00 por mês para chegar até 23\/12\/2027\./,
      )
  })

  test('edits a goal', async () => {
    renderApp('/goals')
    await button('Editar Reserva de emergência').click()
    await dialog()
      .getByRole('textbox', { name: 'Nome da meta' })
      .fill('Reserva da casa')
    await dialog().getByRole('button', { name: 'Salvar' }).click()
    await expect.element(goal('Reserva da casa')).toBeVisible()
  })

  test('deletes a goal after a confirmation', async () => {
    renderApp('/goals')
    await button('Excluir Reserva de emergência').click()
    await confirmation().getByRole('button', { name: 'Excluir meta' }).click()
    await expect.element(goal('Reserva de emergência')).not.toBeInTheDocument()
    expect(goalOf('goal-reserve')).toBeUndefined()
  })

  test('keeps a goal that received the surplus of a closed month', async () => {
    renderApp('/goals')
    await button('Excluir Viagem para Salvador').click()
    await confirmation().getByRole('button', { name: 'Excluir meta' }).click()
    await expect
      .element(confirmation().getByRole('alert'))
      .toHaveTextContent('Reabra o mês antes de excluir a meta.')
    expect(goalOf('goal-trip')).toBeDefined()
  })

  test('sets money aside without moving it', async () => {
    const transactions = store.transactions.length
    renderApp('/goals')
    await button('Guardar em Reserva de emergência').click()
    await expect
      .element(dialog())
      .toHaveTextContent('continua na conta: nada é transferido.')
    await dialog().getByRole('textbox', { name: 'Valor' }).fill('500')
    await dialog().getByRole('button', { name: 'Guardar' }).click()

    await expect
      .element(goal('Reserva de emergência'))
      .toHaveTextContent(/R\$\s6\.500,00guardados/)
    expect(goalOf('goal-reserve')?.contributions.at(-1)).toMatchObject({
      accountId: 'acc-savings',
      amountCents: 50_000,
      date: '2026-12-23',
      fromClosingMonth: null,
      personId: 'helena',
    })
    expect(store.transactions).toHaveLength(transactions)
  })

  test('AC-17: reaching the target notifies once, in the bell', async () => {
    renderApp('/goals')
    await save('Reserva de emergência', '14000')
    await expect
      .element(goal('Reserva de emergência'))
      .toHaveTextContent('Alcançada')
    await save('Reserva de emergência', '1')
    await expect
      .element(goal('Reserva de emergência'))
      .toHaveTextContent(/R\$\s20\.001,00guardados/)
    expect(
      store.notifications.filter(
        ({ description, personId }) =>
          personId === 'helena' && description.includes('Reserva'),
      ),
    ).toHaveLength(1)

    await button(/^Notificações/).click()
    await expect
      .element(
        page.getByText(
          'A meta Reserva de emergência chegou ao valor planejado.',
        ),
      )
      .toBeVisible()
  })

  test('deletes a contribution after a confirmation', async () => {
    renderApp('/goals')
    await button('Ver aportes de Viagem para Salvador').click()
    await button(/em 15\/11\/2026$/).click()
    await confirmation().getByRole('button', { name: 'Excluir aporte' }).click()
    await expect.element(contributions()).not.toHaveTextContent('15/11/2026')
    expect(goalOf('goal-trip')?.contributions).toHaveLength(3)
  })

  test('the server keeps the contribution of a closing', async () => {
    renderApp('/goals')
    await expect.element(goal('Viagem para Salvador')).toBeVisible()
    const response = await fetch(
      '/api/workspaces/ws-casa/goals/goal-trip/contributions/contribution-closing-2026-10',
      { method: 'DELETE' },
    )
    expect(response.status).toBe(409)
  })

  test('AC-14: refuses to delete a contribution dated in a closed month', async () => {
    renderApp('/goals')
    await button('Ver aportes de Viagem para Salvador').click()
    await button(/em 15\/10\/2026$/).click()
    await confirmation().getByRole('button', { name: 'Excluir aporte' }).click()
    await expect
      .element(confirmation().getByRole('alert'))
      .toHaveTextContent('Outubro de 2026 está fechado.')
    expect(goalOf('goal-trip')?.contributions).toHaveLength(4)
  })

  test('shows the refusal of the server in the dialog', async () => {
    worker.use(
      http.post(`${goalsPath}/:goalId/contributions`, () =>
        HttpResponse.json(
          { message: 'Escolha a conta que guarda o dinheiro.' },
          { status: 422 },
        ),
      ),
    )
    renderApp('/goals')
    await save('Reserva de emergência', '10')
    await expect
      .element(dialog().getByRole('alert'))
      .toHaveTextContent('Escolha a conta que guarda o dinheiro.')
  })

  test('AC-2: a viewer reads the contributions and has no write button', async () => {
    renderApp('/goals', { session: viewer })
    await button('Ver aportes de Viagem para Salvador').click()
    await expect.element(contributions()).toBeVisible()
    await expect.element(button(/^Excluir/)).not.toBeInTheDocument()
    await expect.element(button(/^(Guardar|Editar)/)).not.toBeInTheDocument()
    await expect.element(button('Nova meta')).not.toBeInTheDocument()
    const response = await fetch('/api/workspaces/ws-casa/goals', {
      body: '{}',
      method: 'POST',
    })
    expect(response.status).toBe(403)
  })
})
