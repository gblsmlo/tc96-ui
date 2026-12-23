import axe from 'axe-core'
import { http, HttpResponse } from 'msw/http'
import { afterEach, describe, expect, test, vi } from 'vitest'
import { page, userEvent } from 'vitest/browser'
import { worker } from '../mocks/browser.ts'
import { store } from '../mocks/store.ts'
import { holdResponse } from './held-response.ts'
import { renderApp } from './render-app.tsx'

const heading = (name: string | RegExp) =>
  page.getByRole('heading', { level: 1, name })
const alert = () => page.getByRole('alert')
const button = (name: string) => page.getByRole('button', { name })
const field = (name: string) => page.getByRole('textbox', { name })
const password = () => page.getByLabelText('Senha', { exact: true })
const confirmation = () => page.getByLabelText('Confirmar senha')
const account = () => page.getByRole('button', { name: /Teresa|Nova Pessoa/ })

const signIn = async (email: string) => {
  await field('E-mail').fill(email)
  await password().fill('segredo-123')
  await userEvent.keyboard('{Enter}')
}

interface Account {
  confirm?: string
  /** Left out when the page brings it. */
  email?: string
  name: string
  submit: string
}

const fillAccount = async ({
  confirm = 'Segredo-123',
  email,
  name,
  submit,
}: Account) => {
  await field('Nome').fill(name)
  if (email) await field('E-mail').fill(email)
  await password().fill('Segredo-123')
  await confirmation().fill(confirm)
  await button(submit).click()
}

const accept = (name = 'Teresa Souza') =>
  fillAccount({ name, submit: 'Aceitar convite' })

const signUp = (email: string, name = 'Nova Pessoa') =>
  fillAccount({ email, name, submit: 'Criar conta' })

const personOf = (email: string) =>
  store.people.find((person) => person.email === email)

const workspacesOwnedBy = (personId?: string) =>
  store.workspaces.filter(({ ownerId }) => ownerId === personId)

const postAccept = (inviteId: string, email: string) =>
  fetch(`/api/invites/${inviteId}/accept`, {
    body: JSON.stringify({ email, name: 'Outra', password: 'Segredo-123' }),
    method: 'POST',
  })

const failOnce = (
  method: 'get' | 'post',
  path: string,
  message = 'Falhou no servidor.',
  status = 500,
) =>
  worker.use(
    http[method](path, () => HttpResponse.json({ message }, { status }), {
      once: true,
    }),
  )

/** A person who signed up and has no organization yet. */
const newcomer = () => {
  store.people.push({
    email: 'nova@example.com',
    id: 'nova',
    monthStartDay: 1,
    name: 'Nova Pessoa',
  })
  return { personId: 'nova', workspaceId: null }
}

afterEach(() => {
  vi.useRealTimers()
  vi.restoreAllMocks()
})

describe('PageLogin', () => {
  test('AC-3: signing in returns to the page asked for', async () => {
    const { router } = renderApp('/goals', { session: null })
    await signIn('helena@souzalima.example')
    await expect.element(heading('Metas')).toBeInTheDocument()
    expect(router.state.location.pathname).toBe('/goals')
  })

  test.each(['https://evil.example/goals', '//evil.example/goals'])(
    'AC-3: the external return address %s is refused',
    async (address) => {
      const { router } = renderApp(
        `/login?redirect=${encodeURIComponent(address)}`,
        { session: null },
      )
      await signIn('helena@souzalima.example')
      await expect.poll(() => router.state.location.pathname).toBe('/overview')
    },
  )

  test('an unknown e-mail shows the refusal of the server', async () => {
    renderApp('/login', { session: null })
    await signIn('ninguem@souzalima.example')
    await expect
      .element(alert())
      .toHaveTextContent('E-mail ou senha incorretos.')
    expect(store.session).toBeNull()
  })

  test('the form is busy while the server answers', async () => {
    const held = holdResponse()
    worker.use(http.post('/api/session', held.resolver))
    renderApp('/login', { session: null })
    await signIn('helena@souzalima.example')
    await expect
      .poll(() => document.querySelector('form')?.getAttribute('aria-busy'))
      .toBe('true')
    held.release()
    await expect.element(heading('Visão geral')).toBeInTheDocument()
  })

  test('says it is a demo and which e-mail enters', async () => {
    renderApp('/login', { session: null })
    await expect
      .element(page.getByText(/Demonstração: entre com helena@/))
      .toBeVisible()
  })

  test.each([
    ['Esqueceu a senha?', '/forgot-password'],
    ['Criar conta', '/signup'],
  ])('the link %s leads to %s', async (name, path) => {
    const { router } = renderApp('/login', { session: null })
    await page.getByRole('link', { name }).or(button(name)).click()
    await expect.poll(() => router.state.location.pathname).toBe(path)
  })
})

describe('PageForgotPassword', () => {
  const send = async (email: string) => {
    await field('E-mail').fill(email)
    await button('Enviar link').click()
  }

  test.each(['helena@souzalima.example', 'ninguem@souzalima.example'])(
    'the answer for %s names the destination and nothing else',
    async (email) => {
      renderApp('/forgot-password', { session: null })
      await send(email)
      await expect.element(heading('Verifique seu e-mail')).toBeVisible()
      await expect
        .element(
          page.getByText(
            `Enviamos um link para redefinir a senha para ${email}.`,
          ),
        )
        .toBeVisible()
    },
  )

  test('the resend waits 30 seconds, then sends again', async () => {
    const sent = vi.fn()
    worker.use(
      http.post('/api/password/forgot', () => {
        sent()
        return HttpResponse.json({ email: 'helena@souzalima.example' })
      }),
    )
    renderApp('/forgot-password', { session: null })
    await expect.element(field('E-mail')).toBeVisible()
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] })
    await send('helena@souzalima.example')
    await expect.element(button('Reenviar em 30s')).toBeDisabled()

    await vi.advanceTimersByTimeAsync(1000)
    await expect.element(button('Reenviar em 29s')).toBeDisabled()
    for (let second = 0; second < 29; second++) {
      await vi.advanceTimersByTimeAsync(1000)
    }
    await button('Reenviar e-mail').click()

    await expect.element(button('Reenviar em 30s')).toBeDisabled()
    expect(sent).toHaveBeenCalledTimes(2)
  })

  test('a failure of the server is shown and the form stays', async () => {
    failOnce('post', '/api/password/forgot')
    renderApp('/forgot-password', { session: null })
    await send('helena@souzalima.example')
    await expect.element(alert()).toHaveTextContent('Falhou no servidor.')
    await expect.element(field('E-mail')).toBeVisible()
  })
})

describe('PageResetPassword', () => {
  const reset = async (value: string, confirm = value) => {
    await page.getByLabelText('Nova senha', { exact: true }).fill(value)
    await confirmation().fill(confirm)
    await button('Redefinir senha').click()
  }

  test('a new password leads to the login', async () => {
    const { router } = renderApp('/reset-password', { session: null })
    await reset('Segredo-123')
    await expect.poll(() => router.state.location.pathname).toBe('/login')
  })

  test('two different passwords are refused', async () => {
    const { router } = renderApp('/reset-password', { session: null })
    await reset('Segredo-123', 'Segredo-124')
    await expect
      .element(page.getByText('As senhas não coincidem.'))
      .toBeVisible()
    expect(router.state.location.pathname).toBe('/reset-password')
  })

  test('a password under 8 characters is not sent', async () => {
    const sent = vi.fn()
    worker.use(http.post('/api/password/reset', sent))
    const { router } = renderApp('/reset-password', { session: null })
    await reset('curta')
    await expect
      .poll(() => document.querySelector('input:invalid'))
      .not.toBeNull()
    expect(sent).not.toHaveBeenCalled()
    expect(router.state.location.pathname).toBe('/reset-password')
  })

  test('a refusal of the server is shown', async () => {
    failOnce('post', '/api/password/reset', 'O link venceu.', 422)
    renderApp('/reset-password', { session: null })
    await reset('Segredo-123')
    await expect.element(alert()).toHaveTextContent('O link venceu.')
  })
})

describe('PageSignup', () => {
  test('creates the person, signs in and goes to the welcome, with nothing cached from before', async () => {
    const { router } = renderApp('/overview')
    await expect.element(heading('Visão geral')).toBeInTheDocument()
    await router.navigate({ to: '/signup' })
    await signUp('nova@example.com')

    await expect.element(heading('Boas-vindas')).toBeVisible()
    await expect
      .element(page.getByRole('radio', { name: /Só eu/ }))
      .toBeVisible()
    expect(router.state.location.pathname).toBe('/welcome')
    expect(personOf('nova@example.com')).toMatchObject({
      monthStartDay: 1,
      name: 'Nova Pessoa',
    })
    expect(store.session?.personId).toBe(personOf('nova@example.com')?.id)
  })

  test('an e-mail in use is refused on the field', async () => {
    renderApp('/signup', { session: null })
    await signUp('helena@souzalima.example')
    await expect
      .element(field('E-mail'))
      .toHaveAccessibleDescription('Este e-mail já tem uma conta.')
    expect(store.people).toHaveLength(3)
    expect(store.session).toBeNull()
  })

  test('a failure of the server is shown above the form', async () => {
    failOnce('post', '/api/signup')
    renderApp('/signup', { session: null })
    await signUp('nova@example.com')
    await expect.element(alert()).toHaveTextContent('Falhou no servidor.')
  })
})

describe('PageWelcome', () => {
  const create = async (choice: RegExp, name: string) => {
    await page.getByRole('radio', { name: choice }).click()
    await field('Nome da organização').fill(name)
    await button('Criar organização').click()
  }

  const organizationNamed = (name: string) =>
    store.organizations.find((organization) => organization.name === name)

  test('a person with no session is sent to the login', async () => {
    const { router } = renderApp('/welcome', { session: null })
    await expect.element(heading('Entrar')).toBeVisible()
    expect(router.state.location.href).toBe('/login?redirect=%2Fwelcome')
  })

  test('a person with an organization is sent to the overview', async () => {
    const { router } = renderApp('/welcome')
    await expect.element(heading('Visão geral')).toBeInTheDocument()
    expect(router.state.location.pathname).toBe('/overview')
  })

  test('solo creates the owner and one separate workspace with categories', async () => {
    const { router } = renderApp('/welcome', { session: newcomer() })
    await create(/Só eu/, 'Minhas contas')

    await expect.element(heading('Visão geral')).toBeInTheDocument()
    expect(router.state.location.pathname).toBe('/overview')
    const organization = organizationNamed('Minhas contas')
    expect(organization?.kind).toBe('solo')
    expect(
      store.members.filter(
        ({ organizationId }) => organizationId === organization?.id,
      ),
    ).toEqual([
      { organizationId: organization?.id, personId: 'nova', role: 'owner' },
    ])
    const workspaces = store.workspaces.filter(
      ({ organizationId }) => organizationId === organization?.id,
    )
    expect(workspaces).toMatchObject([{ kind: 'separate', ownerId: 'nova' }])
    const categories = store.categories.filter(
      ({ workspaceId }) => workspaceId === workspaces[0]?.id,
    )
    expect(
      categories.filter(({ direction }) => direction === 'expense'),
    ).toHaveLength(8)
    expect(
      categories.filter(({ direction }) => direction === 'income'),
    ).toHaveLength(2)
  })

  test('family creates Casa, split equally, and the workspace of the owner', async () => {
    renderApp('/welcome', { session: newcomer() })
    await create(/Família/, 'Família Nova')

    await expect.element(heading('Visão geral')).toBeInTheDocument()
    const organization = organizationNamed('Família Nova')
    const workspaces = store.workspaces.filter(
      ({ organizationId }) => organizationId === organization?.id,
    )
    expect(workspaces).toMatchObject([
      {
        kind: 'home',
        monthStartDay: 1,
        name: 'Casa',
        split: {
          mode: 'equal',
          shares: [{ incomeCents: 0, personId: 'nova' }],
        },
      },
      { kind: 'separate', ownerId: 'nova' },
    ])
    for (const { id } of workspaces)
      expect(
        store.categories.filter(({ workspaceId }) => workspaceId === id),
      ).toHaveLength(10)
    expect(store.session?.workspaceId).toBe(workspaces[0]?.id)
  })

  test('a blank name is refused with the message of the server', async () => {
    renderApp('/welcome', { session: newcomer() })
    await create(/Só eu/, '   ')
    await expect
      .element(alert())
      .toHaveTextContent('Informe o nome da organização.')
    expect(store.organizations).toHaveLength(1)
  })

  test('is busy while the session loads', async () => {
    const held = holdResponse()
    worker.use(http.get('/api/session', held.resolver))
    renderApp('/welcome', { session: newcomer() })
    await expect
      .element(page.getByRole('status', { name: 'Carregando sua conta' }))
      .toHaveAttribute('aria-busy', 'true')
    held.release()
    await expect.element(button('Criar organização')).toBeVisible()
  })

  test('when the session cannot be read, the retry shows the form', async () => {
    worker.use(
      http.get('/api/session', () => HttpResponse.json(null, { status: 500 })),
    )
    renderApp('/welcome', { session: newcomer() })
    await expect.element(button('Tentar novamente')).toBeVisible()
    worker.resetHandlers()
    await button('Tentar novamente').click()
    await expect.element(button('Criar organização')).toBeVisible()
  })
})

describe('PageInvite', () => {
  const toMember = () => {
    const invite = store.invites.find(({ id }) => id === 'invite-teresa')
    if (invite) invite.role = 'member'
  }

  test('says who invited, to which organization and with which role', async () => {
    renderApp('/invite/invite-teresa', { session: null })
    await expect
      .element(heading('Convite para Família Souza Lima'))
      .toBeVisible()
    await expect
      .element(
        page.getByText(
          'Helena Souza convidou você para Família Souza Lima com o papel Leitura. Crie sua conta para entrar.',
        ),
      )
      .toBeVisible()
  })

  test('AC-4: a member who accepts gets a workspace, signs in and the home is told', async () => {
    toMember()
    const { router } = renderApp('/invite/invite-teresa', { session: null })
    await accept()

    await expect.element(heading('Visão geral')).toBeInTheDocument()
    await expect.element(account()).toBeVisible()
    expect(router.state.location.pathname).toBe('/overview')
    const teresa = personOf('teresa@souzalima.example')
    expect(store.members).toContainEqual({
      organizationId: 'org-souza-lima',
      personId: teresa?.id,
      role: 'member',
    })
    expect(workspacesOwnedBy(teresa?.id)).toMatchObject([{ kind: 'separate' }])
    expect(store.invites.find(({ id }) => id === 'invite-teresa')?.status).toBe(
      'accepted',
    )
    expect(
      store.notifications
        .filter(
          ({ description }) =>
            description ===
            'Teresa Souza agora participa de Família Souza Lima.',
        )
        .map(({ event, personId, workspaceId }) => ({
          event,
          personId,
          workspaceId,
        })),
    ).toEqual(
      ['helena', 'caio', 'lucia'].map((personId) => ({
        event: 'invite_accepted',
        personId,
        workspaceId: 'ws-casa',
      })),
    )
  })

  test('a viewer who accepts gets no workspace of their own', async () => {
    renderApp('/invite/invite-teresa', { session: null })
    await accept()
    await expect.element(heading('Visão geral')).toBeInTheDocument()
    expect(workspacesOwnedBy(personOf('teresa@souzalima.example')?.id)).toEqual(
      [],
    )
  })

  test('the e-mail of the invite is shown and cannot be changed', async () => {
    renderApp('/invite/invite-teresa', { session: null })
    await expect
      .element(field('E-mail'))
      .toHaveValue('teresa@souzalima.example')
    await expect.element(field('E-mail')).toHaveAttribute('readonly')
  })

  test('the server refuses another e-mail', async () => {
    renderApp('/invite/invite-teresa', { session: null })
    await expect.element(field('E-mail')).toBeVisible()
    expect(
      (await postAccept('invite-teresa', 'outra@souzalima.example')).status,
    ).toBe(422)
    expect(store.people).toHaveLength(3)
  })

  test('AC-4: an accepted invite cannot be accepted again', async () => {
    const { router } = renderApp('/invite/invite-teresa', { session: null })
    await accept()
    await expect.element(heading('Visão geral')).toBeInTheDocument()
    store.session = null
    expect(
      (await postAccept('invite-teresa', 'teresa@souzalima.example')).status,
    ).toBe(409)

    await router.navigate({
      params: { inviteId: 'invite-teresa' },
      to: '/invite/$inviteId',
    })
    await expect.element(heading('Este convite já foi aceito')).toBeVisible()
    await expect.element(field('Nome')).not.toBeInTheDocument()
  })

  test.each([
    ['invite-rafael', 'pending', 'Este convite expirou'],
    ['invite-teresa', 'revoked', 'Este convite foi cancelado'],
  ] as const)(
    'AC-4: the invite %s (%s) says why and offers no form',
    async (inviteId, status, title) => {
      const invite = store.invites.find(({ id }) => id === inviteId)
      if (invite) invite.status = status
      const { router } = renderApp(`/invite/${inviteId}`, { session: null })
      await expect.element(heading(title)).toBeVisible()
      await expect.element(field('Nome')).not.toBeInTheDocument()
      expect((await postAccept(inviteId, invite?.email ?? '')).status).toBe(409)

      await page.getByRole('link', { name: 'Ir para entrar' }).click()
      await expect.poll(() => router.state.location.pathname).toBe('/login')
    },
  )

  test('an unknown invite is not found', async () => {
    renderApp('/invite/nope', { session: null })
    await expect.element(heading('Convite não encontrado')).toBeVisible()
    await expect.element(field('Nome')).not.toBeInTheDocument()
  })

  test('a signed in person signs out before accepting', async () => {
    renderApp('/invite/invite-teresa')
    await expect.element(heading('Você já está em uma conta')).toBeVisible()
    await expect
      .element(page.getByText(/Você está na conta helena@/))
      .toBeVisible()
    await button('Sair e continuar').click()
    await expect.element(button('Aceitar convite')).toBeVisible()
    expect(store.session).toBeNull()
  })

  test('is busy while the invite loads', async () => {
    const held = holdResponse()
    worker.use(http.get('/api/invites/:id', held.resolver))
    renderApp('/invite/invite-teresa', { session: null })
    await expect
      .element(page.getByRole('status', { name: 'Carregando convite' }))
      .toHaveAttribute('aria-busy', 'true')
    held.release()
    await expect.element(button('Aceitar convite')).toBeVisible()
  })

  test('when the invite cannot be read, the retry shows it', async () => {
    worker.use(
      http.get('/api/invites/:id', () =>
        HttpResponse.json(null, { status: 500 }),
      ),
    )
    renderApp('/invite/invite-teresa', { session: null })
    await expect.element(button('Tentar novamente')).toBeVisible()
    worker.resetHandlers()
    await button('Tentar novamente').click()
    await expect.element(button('Aceitar convite')).toBeVisible()
  })
})

describe.each(['light', 'dark'] as const)(
  'the public pages in the %s theme',
  (theme) => {
    const preferTheme = () => {
      const matchMedia = window.matchMedia.bind(window)
      vi.spyOn(window, 'matchMedia').mockImplementation((query) => {
        const list = matchMedia(query)
        if (query !== '(prefers-color-scheme: dark)') return list
        return Object.defineProperty(list, 'matches', {
          value: theme === 'dark',
        })
      })
    }

    test.each([
      ['/login', 'Entrar', false],
      ['/forgot-password', 'Esqueceu a senha?', false],
      ['/reset-password', 'Redefinir senha', false],
      ['/signup', 'Criar conta', false],
      ['/welcome', 'Boas-vindas', true],
      ['/invite/invite-teresa', 'Convite para Família Souza Lima', false],
      ['/invite/invite-rafael', 'Este convite expirou', false],
    ] as const)(
      '%s has one main, its heading and no axe violation',
      async (path, title, signedIn) => {
        preferTheme()
        renderApp(path, { session: signedIn ? newcomer() : null })
        await expect.element(heading(title)).toBeVisible()
        if (signedIn)
          await expect.element(button('Criar organização')).toBeVisible()
        await expect.element(page.getByRole('main')).toBeVisible()
        await Promise.allSettled(
          document
            .getAnimations()
            .filter((a) => a.effect?.getTiming().iterations !== Infinity)
            .map((a) => a.finished),
        )
        const { violations } = await axe.run(document.body)
        expect(
          violations.map(({ id, nodes }) => ({
            id,
            nodes: nodes.map(({ html }) => html),
          })),
        ).toEqual([])
      },
    )
  },
)
