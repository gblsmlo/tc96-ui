import { http, HttpResponse } from 'msw/http'
import { describe, expect, test } from 'vitest'
import { page, userEvent } from 'vitest/browser'
import { worker } from '../mocks/browser.ts'
import { type StoredSession, store } from '../mocks/store.ts'
import { holdResponse } from './held-response.ts'
import { renderApp } from './render-app.tsx'

const helena: StoredSession = { personId: 'helena', workspaceId: 'ws-helena' }
const caio: StoredSession = { personId: 'caio', workspaceId: 'ws-casa' }
const lucia: StoredSession = { personId: 'lucia', workspaceId: 'ws-casa' }

const button = (name: RegExp | string) =>
  page.getByRole('button', { exact: typeof name === 'string', name })
const dialog = () => page.getByRole('dialog')
const confirmation = () => page.getByRole('alertdialog')
const alert = () => page.getByRole('alert')
const text = (value: RegExp | string) => page.getByText(value).first()

const choose = async (select: string, option: string) => {
  await button(new RegExp(`^${select}`))
    .or(page.getByRole('combobox', { name: select }))
    .first()
    .click()
  await page.getByRole('option', { exact: true, name: option }).click()
}

const pickAction = async (row: string, action: string) => {
  await button(`Ações de ${row}`).click()
  await page.getByRole('menuitem', { name: action }).click()
}

const fillName = async (name: string, submit: string) => {
  await dialog().getByRole('textbox', { name: 'Nome' }).fill(name)
  await dialog().getByRole('button', { name: submit }).click()
}

const api = async (method: string, path: string, body?: unknown) => {
  const response = await fetch(path, {
    body: JSON.stringify(body),
    headers: { 'content-type': 'application/json' },
    method,
  })
  return response.status
}

const makeSolo = () => {
  for (const organization of store.organizations) organization.kind = 'solo'
  store.workspaces = store.workspaces.filter(({ kind }) => kind !== 'home')
}

const role = (personId: string) =>
  store.members.find((member) => member.personId === personId)?.role

describe('the profile', () => {
  test('saves the name and the e-mail when the field is left', async () => {
    renderApp('/settings/profile')
    await page.getByRole('textbox', { name: 'Nome' }).fill('Helena Lima')
    await page
      .getByRole('textbox', { name: 'E-mail' })
      .fill('lima@casa.example')
    await userEvent.keyboard('{Enter}')
    await expect
      .poll(() => store.people.find(({ id }) => id === 'helena'))
      .toMatchObject({ email: 'lima@casa.example', name: 'Helena Lima' })
  })

  test('a refused e-mail says why', async () => {
    renderApp('/settings/profile')
    await page
      .getByRole('textbox', { name: 'E-mail' })
      .fill('caio@souzalima.example')
    await userEvent.keyboard('{Enter}')
    await expect
      .element(alert())
      .toHaveTextContent('Esse e-mail já é usado por outra pessoa.')
  })

  test('offers no photo, which the app does not store', async () => {
    renderApp('/settings/profile')
    await expect
      .element(page.getByRole('textbox', { name: 'E-mail' }))
      .toBeVisible()
    await expect.element(button('Enviar avatar')).not.toBeInTheDocument()
  })

  test('AC-16: a new start day moves the month of the separate workspace at once, not the home', async () => {
    renderApp('/settings/profile', { session: helena })
    await expect.element(text(/Seu mês vai de 5 a 4/)).toBeVisible()
    await expect.element(text('5 de dez. a 4 de jan.')).toBeVisible()

    await choose('Dia de início do mês', 'Dia 25')
    await expect.element(text(/Seu mês vai de 25 a 24/)).toBeVisible()
    await expect.element(text('25 de nov. a 24 de dez.')).toBeVisible()

    await page.getByRole('link', { name: 'Workspaces' }).click()
    await expect
      .element(text(/sua · mês atual: 25 de nov\. a 24 de dez\./))
      .toBeVisible()
    await expect
      .element(text(/da família · mês atual: 1 de dez\. a 31 de dez\./))
      .toBeVisible()
  })
})

describe('the workspaces', () => {
  test('creates a separate workspace and makes it current', async () => {
    renderApp('/settings/workspaces')
    await button('Novo workspace').click()
    await fillName('Ateliê', 'Criar workspace')
    await button('Usar Ateliê').click()
    await expect
      .poll(() => store.session?.workspaceId)
      .toBe(store.workspaces.find(({ name }) => name === 'Ateliê')?.id)
    await expect.element(button('Usar Casa')).toBeVisible()
  })

  test('a repeated name is refused in the dialog', async () => {
    renderApp('/settings/workspaces')
    await button('Novo workspace').click()
    await fillName('casa', 'Criar workspace')
    await expect
      .element(dialog().getByRole('alert'))
      .toHaveTextContent('Já existe um workspace com esse nome.')
  })

  test('renames a workspace and the organization', async () => {
    renderApp('/settings/workspaces')
    await button('Renomear Helena').click()
    await fillName('Só minha', 'Salvar')
    await expect.element(button('Renomear Só minha')).toBeVisible()

    await button('Renomear organização').click()
    await fillName('Casa Souza', 'Salvar')
    await expect.element(text('Casa Souza')).toBeVisible()
    expect(store.organizations[0]?.name).toBe('Casa Souza')
  })

  test('the owner changes the start day of the home', async () => {
    renderApp('/settings/workspaces')
    await choose('Dia de início do mês da casa', 'Dia 10')
    await expect.element(text(/O mês da casa vai de 10 a 9/)).toBeVisible()
    await expect.element(text('10 de dez. a 9 de jan.')).toBeVisible()
  })

  test('the owner changes the division, with a preview of the percentages', async () => {
    renderApp('/settings/workspaces')
    await expect.element(text('67%')).toBeVisible()
    await button('Editar divisão').click()
    const income = dialog().getByRole('textbox', {
      name: 'Renda de Caio',
    })
    await income.fill('6000')
    await userEvent.keyboard('{Enter}')
    await expect
      .element(dialog().getByRole('list', { name: 'Prévia da divisão' }))
      .toHaveTextContent('Helena Souza: 50%Caio Lima: 50%')
    await dialog().getByRole('button', { name: 'Salvar divisão' }).click()
    await expect.element(dialog()).not.toBeInTheDocument()
    expect(
      store.workspaces.find(({ id }) => id === 'ws-casa')?.split?.shares,
    ).toEqual([
      { incomeCents: 600_000, personId: 'helena' },
      { incomeCents: 600_000, personId: 'caio' },
    ])
  })

  test('equal parts leave a person out of the division when switched off', async () => {
    renderApp('/settings/workspaces')
    await button('Editar divisão').click()
    await choose('Divisão', 'Partes iguais')
    await dialog().getByRole('switch', { name: 'Caio divide' }).click()
    await dialog().getByRole('button', { name: 'Salvar divisão' }).click()
    await expect.element(dialog()).not.toBeInTheDocument()
    await expect.element(text('100%')).toBeVisible()
    expect(store.workspaces.find(({ id }) => id === 'ws-casa')?.split).toEqual({
      mode: 'equal',
      shares: [{ incomeCents: 600_000, personId: 'helena' }],
    })
  })

  test('AC-1: a solo organization has no home until it becomes a family', async () => {
    makeSolo()
    renderApp('/settings/workspaces', { session: helena })
    await expect.element(button('Renomear Helena')).toBeVisible()
    await expect.element(button('Renomear Casa')).not.toBeInTheDocument()
    await expect.element(button('Editar divisão')).not.toBeInTheDocument()

    await button('Transformar em família').click()
    await confirmation().getByRole('button', { name: 'Criar a casa' }).click()
    await expect.element(button('Usar Casa')).toBeVisible()
    await expect.element(button('Editar divisão')).toBeVisible()
    expect(store.organizations[0]?.kind).toBe('family')
  })

  test('AC-2: a member creates a workspace but does not change the organization or the home', async () => {
    renderApp('/settings/workspaces', { session: caio })
    await expect.element(button('Novo workspace')).toBeVisible()
    await expect.element(button('Renomear Caio')).toBeVisible()
    for (const name of [
      'Renomear organização',
      'Renomear Casa',
      'Editar divisão',
    ])
      await expect.element(button(name)).not.toBeInTheDocument()
    expect(await api('PATCH', '/api/organization', { name: 'x' })).toBe(403)
    expect(
      await api('PATCH', '/api/workspaces/ws-casa', { monthStartDay: 3 }),
    ).toBe(403)
  })

  test('AC-2: a viewer has no write button and every write is refused', async () => {
    renderApp('/settings/workspaces', { session: lucia })
    await expect.element(text(/da família · mês atual/)).toBeVisible()
    for (const name of ['Novo workspace', 'Renomear Casa', 'Editar divisão'])
      await expect.element(button(name)).not.toBeInTheDocument()
    expect(await api('POST', '/api/workspaces', { name: 'x' })).toBe(403)
    expect(await api('PATCH', '/api/workspaces/ws-casa', { name: 'x' })).toBe(
      403,
    )
    expect(
      await api('POST', '/api/workspaces/ws-casa/tags', { name: 'x' }),
    ).toBe(403)
    expect(
      await api('POST', '/api/workspaces/ws-casa/categories', { name: 'x' }),
    ).toBe(403)
  })
})

describe('the members', () => {
  const invite = async (email: string) => {
    await button('Convidar pessoa').click()
    await dialog().getByRole('textbox', { name: 'E-mail' }).fill(email)
    await dialog().getByRole('button', { name: 'Criar convite' }).click()
  }

  test('shows loading, then the members', async () => {
    const held = holdResponse()
    worker.use(http.get('/api/members', held.resolver, { once: true }))
    renderApp('/settings/members')
    await expect
      .element(page.getByRole('status', { name: 'Carregando membros' }))
      .toBeInTheDocument()
    held.release()
    await expect.element(text('Caio Lima')).toBeVisible()
  })

  test('retries after a failed load', async () => {
    worker.use(
      http.get('/api/members', () => HttpResponse.json(null, { status: 500 })),
    )
    renderApp('/settings/members')
    await expect
      .element(text('Não foi possível carregar os membros'), {
        timeout: 15_000,
      })
      .toBeVisible()
    worker.resetHandlers()
    await button('Tentar novamente').click()
    await expect.element(text('Caio Lima')).toBeVisible()
  })

  test('says which invite expired', async () => {
    renderApp('/settings/members')
    await expect
      .element(text(/Enviado em 10\/11\/2026, expirado em 17\/11\/2026/))
      .toBeVisible()
    await expect
      .element(text(/Enviado em 20\/12\/2026, vale até 27\/12\/2026/))
      .toBeVisible()
    await expect.element(text('Expirado')).toBeVisible()
    await expect.element(text('Pendente').first()).toBeVisible()
  })

  test('invites a person and shows the link to copy', async () => {
    renderApp('/settings/members')
    await invite('bia@souzalima.example')
    await expect.element(text('bia@souzalima.example')).toBeVisible()
    const created = store.invites.at(-1)
    expect(created).toMatchObject({
      expiresOn: '2026-12-30',
      role: 'member',
      sentOn: '2026-12-23',
    })
    await expect
      .element(page.getByRole('textbox', { name: 'Link do convite' }))
      .toHaveValue(`${window.location.origin}/invite/${created?.id}`)
  })

  test.each([
    ['caio@souzalima.example', 'Essa pessoa já faz parte da família.'],
    ['teresa@souzalima.example', 'Já existe um convite para esse e-mail.'],
    ['bia', 'Informe um e-mail válido.'],
  ])('refuses to invite %s', async (email, message) => {
    renderApp('/settings/members')
    await invite(email)
    await expect.element(dialog().getByRole('alert')).toHaveTextContent(message)
  })

  test('changes a role', async () => {
    renderApp('/settings/members')
    await choose('Papel de Caio Lima', 'Leitura')
    await expect.poll(() => role('caio')).toBe('viewer')
  })

  test('a refused role change keeps the role on screen and says why', async () => {
    worker.use(
      http.patch('/api/members/:personId', () =>
        HttpResponse.json({ message: 'Não deu.' }, { status: 409 }),
      ),
    )
    renderApp('/settings/members')
    await choose('Papel de Caio Lima', 'Leitura')
    await expect.element(alert()).toHaveTextContent('Não deu.')
    await expect
      .element(page.getByRole('combobox', { name: 'Papel de Caio Lima' }))
      .toHaveTextContent('Membro')
  })

  test('removes a member and the separate workspace, after a confirmation that says so', async () => {
    renderApp('/settings/members')
    await pickAction('Caio Lima', 'Remover da família')
    await expect
      .element(confirmation())
      .toHaveTextContent('O workspace separado dela')
    await confirmation().getByRole('button', { name: 'Remover' }).click()
    await expect.element(text('Caio Lima')).not.toBeInTheDocument()
    expect(store.workspaces.map(({ id }) => id)).toEqual([
      'ws-casa',
      'ws-helena',
    ])
    expect(
      store.transactions.some(({ workspaceId }) => workspaceId === 'ws-caio'),
    ).toBe(false)
    expect(
      store.workspaces[0]?.split?.shares.map(({ personId }) => personId),
    ).toEqual(['helena'])
  })

  test('resends an expired invite for 7 more days', async () => {
    renderApp('/settings/members')
    await pickAction('rafael@souzalima.example', 'Reenviar convite')
    await expect
      .element(text(/Enviado em 23\/12\/2026, vale até 30\/12\/2026/))
      .toBeVisible()
  })

  test('revokes an invite after a confirmation', async () => {
    renderApp('/settings/members')
    await pickAction('teresa@souzalima.example', 'Cancelar convite')
    await confirmation()
      .getByRole('button', { name: 'Cancelar convite' })
      .click()
    await expect
      .element(text('teresa@souzalima.example'))
      .not.toBeInTheDocument()
    expect(store.invites.find(({ id }) => id === 'invite-teresa')?.status).toBe(
      'revoked',
    )
  })

  test.each([
    ['member', caio],
    ['viewer', lucia],
  ])(
    'AC-2: a %s reads the list and changes nothing',
    async (_role, session) => {
      renderApp('/settings/members', { session })
      await expect.element(text('Helena Souza')).toBeVisible()
      await expect.element(button('Convidar pessoa')).not.toBeInTheDocument()
      await expect.element(button(/^Ações de/)).not.toBeInTheDocument()
      await expect.element(page.getByRole('combobox')).not.toBeInTheDocument()
      expect(
        await api('POST', '/api/invites', { email: 'a@b.co', role: 'member' }),
      ).toBe(403)
      expect(await api('PATCH', '/api/members/caio', { role: 'viewer' })).toBe(
        403,
      )
      expect(await api('DELETE', '/api/members/caio')).toBe(403)
      expect(await api('POST', '/api/invites/invite-teresa/resend')).toBe(403)
      expect(await api('DELETE', '/api/invites/invite-teresa')).toBe(403)
    },
  )

  test('a solo organization is told that members need a family', async () => {
    makeSolo()
    renderApp('/settings/members', { session: helena })
    await expect
      .element(text('Membros precisam de uma organização familiar'))
      .toBeVisible()
    await page.getByRole('link', { name: 'Ver Workspaces' }).click()
    await expect.element(button('Transformar em família')).toBeVisible()
  })
})

describe('the categories', () => {
  const category = (name: string) =>
    store.categories.find((candidate) => candidate.name === name)

  test('counts the transactions of a category with its subcategories', async () => {
    const count = store.transactions.filter(({ categoryId }) =>
      ['cat-market', 'cat-fair'].includes(categoryId ?? ''),
    ).length
    renderApp('/settings/categories')
    await expect
      .element(page.getByRole('region', { name: 'Mercado' }))
      .toHaveTextContent(`${count} transações`)
  })

  test('retries after a failed load', async () => {
    worker.use(
      http.get('/api/workspaces/:workspaceId/categories', () =>
        HttpResponse.json(null, { status: 500 }),
      ),
    )
    renderApp('/settings/categories')
    await expect
      .element(text('Não foi possível carregar as categorias'), {
        timeout: 15_000,
      })
      .toBeVisible()
    worker.resetHandlers()
    await button('Tentar novamente').click()
    await expect.element(text('Mercado')).toBeVisible()
  })

  test('offers to create the first one', async () => {
    store.categories = []
    renderApp('/settings/categories')
    await expect.element(text('Nenhuma categoria ainda')).toBeVisible()
    await button('Nova categoria').click()
    await choose('Tipo', 'Receita')
    await fillName('Aluguéis', 'Criar categoria')
    await expect.element(text('Aluguéis')).toBeVisible()
    expect(category('Aluguéis')).toMatchObject({
      direction: 'income',
      parentId: null,
      workspaceId: 'ws-casa',
    })
  })

  test('edits the name', async () => {
    renderApp('/settings/categories')
    await pickAction('Mercado', 'Editar')
    await fillName('Supermercado', 'Salvar')
    await expect.element(text('Supermercado')).toBeVisible()
  })

  test('adds a subcategory, one level only', async () => {
    renderApp('/settings/categories')
    await pickAction('Transporte', 'Adicionar subcategoria')
    await fillName('Combustível', 'Criar subcategoria')
    await expect.element(text('Combustível')).toBeVisible()
    expect(category('Combustível')?.parentId).toBe('cat-transport')
    await button('Ações de Combustível').click()
    await expect
      .element(page.getByRole('menuitem', { name: 'Editar' }))
      .toBeVisible()
    await expect
      .element(page.getByRole('menuitem', { name: 'Adicionar subcategoria' }))
      .not.toBeInTheDocument()
    expect(
      await api('POST', '/api/workspaces/ws-casa/categories', {
        direction: 'expense',
        name: 'Etanol',
        parentId: category('Combustível')?.id,
      }),
    ).toBe(422)
  })

  test('archives a category with its subcategories, and restores them', async () => {
    renderApp('/settings/categories')
    await pickAction('Mercado', 'Arquivar')
    await confirmation().getByRole('button', { name: 'Arquivar' }).click()
    await expect.poll(() => category('Feira')?.archived).toBe(true)
    expect(category('Mercado')?.archived).toBe(true)

    await button('Arquivadas').click()
    await pickAction('Mercado', 'Restaurar')
    await expect.poll(() => category('Feira')?.archived).toBe(false)
    expect(category('Mercado')?.archived).toBe(false)
  })

  test('AC-2: a viewer reads the categories and has no write button', async () => {
    renderApp('/settings/categories', { session: lucia })
    await expect.element(text('Mercado')).toBeVisible()
    await expect.element(button('Nova categoria')).not.toBeInTheDocument()
    await expect.element(button(/^Ações de/)).not.toBeInTheDocument()
  })
})

describe('the tags', () => {
  const tag = (id: string) =>
    store.tags.find((candidate) => candidate.id === id)
  const tagged = (id: string) =>
    store.transactions.filter(({ tagIds }) => tagIds.includes(id))

  test('says how many transactions have each tag', async () => {
    const count = tagged('tag-trip').length
    renderApp('/settings/tags')
    await expect
      .element(page.getByRole('region', { name: 'Viagem' }))
      .toHaveTextContent(`${count} transaç`)
  })

  test('retries after a failed load', async () => {
    worker.use(
      http.get('/api/workspaces/:workspaceId/tags', () =>
        HttpResponse.json(null, { status: 500 }),
      ),
    )
    renderApp('/settings/tags')
    await expect
      .element(text('Não foi possível carregar as tags'), { timeout: 15_000 })
      .toBeVisible()
    worker.resetHandlers()
    await button('Tentar novamente').click()
    await expect.element(text('Viagem')).toBeVisible()
  })

  test('creates the first tag with a color', async () => {
    store.tags = []
    renderApp('/settings/tags')
    await expect.element(text('Nenhuma tag ainda')).toBeVisible()
    await button('Nova tag').click()
    await choose('Cor', 'Violeta')
    await fillName('Escola', 'Criar tag')
    await expect.element(text('Escola')).toBeVisible()
    expect(store.tags).toMatchObject([
      {
        colorClassName: 'bg-violet-700 dark:bg-violet-500',
        name: 'Escola',
        workspaceId: 'ws-casa',
      },
    ])
  })

  test('edits a tag', async () => {
    renderApp('/settings/tags')
    await pickAction('Viagem', 'Editar')
    await fillName('Férias', 'Salvar')
    await expect.element(text('Férias')).toBeVisible()
    expect(tag('tag-trip')?.name).toBe('Férias')
  })

  test('deletes a tag and takes it off the transactions, after a confirmation', async () => {
    store.closings = []
    renderApp('/settings/tags')
    await pickAction('Viagem', 'Excluir')
    await confirmation().getByRole('button', { name: 'Excluir' }).click()
    await expect.element(text('Viagem')).not.toBeInTheDocument()
    expect(tag('tag-trip')).toBeUndefined()
    expect(tagged('tag-trip')).toEqual([])
  })

  test('a tag used in a closed month is kept, and the page says why', async () => {
    const [first] = tagged('tag-trip')
    const [closing] = store.closings.filter(
      ({ workspaceId }) => workspaceId === 'ws-casa',
    )
    if (first && closing) first.date = closing.start
    renderApp('/settings/tags')
    await pickAction('Viagem', 'Excluir')
    await confirmation().getByRole('button', { name: 'Excluir' }).click()
    await expect.element(alert()).toHaveTextContent('está fechado')
    expect(tag('tag-trip')).toBeDefined()
  })

  test('offers no subtag', async () => {
    renderApp('/settings/tags')
    await button('Ações de Viagem').click()
    await expect
      .element(page.getByRole('menuitem', { name: 'Excluir' }))
      .toBeVisible()
    await expect
      .element(page.getByRole('menuitem', { name: 'Adicionar subtag' }))
      .not.toBeInTheDocument()
  })

  test('AC-2: a viewer reads the tags and has no write button', async () => {
    renderApp('/settings/tags', { session: lucia })
    await expect.element(text('Viagem')).toBeVisible()
    await expect.element(button('Nova tag')).not.toBeInTheDocument()
    await expect.element(button(/^Ações de/)).not.toBeInTheDocument()
  })
})

describe('the notification channels', () => {
  const box = (name: string) => page.getByRole('checkbox', { name })
  const preferences = () => store.notificationPreferences.helena

  test('shows the three groups and saves a channel of an event', async () => {
    renderApp('/settings/notifications')
    await expect.element(box('Fatura fechada por E-mail')).not.toBeChecked()
    await box('Fatura fechada por E-mail').click()
    await expect.element(box('Fatura fechada por E-mail')).toBeChecked()
    await expect.poll(() => preferences()?.invoice_closed.email).toBe(true)

    await page.getByRole('tab', { name: 'Orçamento e metas' }).click()
    await box('Orçamento estourado por Celular').click()
    await expect.poll(() => preferences()?.budget_over.push).toBe(false)

    await page.getByRole('tab', { name: 'Família e mês' }).click()
    await expect.element(box('Convite aceito por App')).toBeChecked()
  })

  test('retries after a failed load', async () => {
    worker.use(
      http.get('/api/me/notification-preferences', () =>
        HttpResponse.json(null, { status: 500 }),
      ),
    )
    renderApp('/settings/notifications')
    await expect
      .element(text('Não foi possível carregar os avisos'), {
        timeout: 15_000,
      })
      .toBeVisible()
    worker.resetHandlers()
    await button('Tentar novamente').click()
    await expect.element(box('Fatura fechada por App')).toBeChecked()
  })

  test('a refused change is undone and says why', async () => {
    worker.use(
      http.put('/api/me/notification-preferences', () =>
        HttpResponse.json({ message: 'Não deu.' }, { status: 422 }),
      ),
    )
    renderApp('/settings/notifications')
    await box('Fatura fechada por E-mail').click()
    await expect.element(alert()).toHaveTextContent('Não deu.')
    await expect.element(box('Fatura fechada por E-mail')).not.toBeChecked()
  })
})
