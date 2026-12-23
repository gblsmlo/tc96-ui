import { http, HttpResponse } from 'msw/http'
import type { NewAccount, NewOrganization } from '../../api/auth.ts'
import { inviteStatus } from '../../domain/access.ts'
import type {
  CategoryDirection,
  Invite,
  Person,
  Workspace,
} from '../../domain/types.ts'
import {
  refusal,
  requireFound,
  requirePerson,
  workspacesOf,
} from '../access.ts'
import { notify } from '../notify.ts'
import { defaultPreferences } from '../records/notifications.ts'
import { today } from '../records/today.ts'
import { store } from '../store.ts'

const starterCategories: Record<CategoryDirection, readonly string[]> = {
  expense: [
    'Moradia',
    'Mercado',
    'Contas da casa',
    'Transporte',
    'Saúde',
    'Educação',
    'Lazer',
    'Compras',
  ],
  income: ['Salário', 'Outras receitas'],
}

const closedInvites = {
  accepted: 'Este convite já foi aceito.',
  expired: 'Este convite expirou.',
  revoked: 'Este convite foi cancelado.',
}

const minimumPassword = 8

const emailOf = (value: string) => value.trim().toLowerCase()

function requireAccount({ email, name, password }: NewAccount) {
  if (!name.trim()) throw refusal(422, 'Informe o seu nome.')
  if (!/^\S+@\S+$/.test(emailOf(email)))
    throw refusal(422, 'Informe um e-mail válido.')
  if (password.length < minimumPassword)
    throw refusal(422, 'A senha precisa de pelo menos 8 caracteres.')
}

function createPerson(name: string, email: string): Person {
  const person = {
    email: emailOf(email),
    id: crypto.randomUUID(),
    monthStartDay: 1,
    name: name.trim(),
  }
  store.people.push(person)
  store.notificationPreferences[person.id] = structuredClone(defaultPreferences)
  return person
}

function createWorkspace(workspace: Omit<Workspace, 'id'>): Workspace['id'] {
  const id = crypto.randomUUID()
  store.workspaces.push({ ...workspace, id })
  for (const direction of ['expense', 'income'] as const)
    store.categories.push(
      ...starterCategories[direction].map((name) => ({
        archived: false,
        direction,
        id: crypto.randomUUID(),
        name,
        parentId: null,
        workspaceId: id,
      })),
    )
  return id
}

const createSeparateWorkspace = (organizationId: string, person: Person) =>
  createWorkspace({
    kind: 'separate',
    monthStartDay: null,
    name: person.name.split(' ')[0] ?? person.name,
    organizationId,
    ownerId: person.id,
    split: null,
  })

const requireInvite = (inviteId: unknown): Invite =>
  requireFound(
    store.invites.find(({ id }) => id === inviteId),
    'Convite não encontrado.',
  )

const organizationOf = (organizationId: string) =>
  requireFound(
    store.organizations.find(({ id }) => id === organizationId),
    'Organização não encontrada.',
  )

const signedInPerson = () =>
  store.people.find(({ id }) => id === store.session?.personId)

export const authHandlers = [
  // The answer never tells whether the e-mail has an account.
  http.post('/api/password/forgot', async ({ request }) => {
    const { email } = (await request.json()) as { email: string }
    return HttpResponse.json({ email: emailOf(email) })
  }),
  http.post('/api/password/reset', async ({ request }) => {
    const { password } = (await request.json()) as { password: string }
    if (password.length < minimumPassword)
      return refusal(422, 'A senha precisa de pelo menos 8 caracteres.')
    return HttpResponse.json(null)
  }),
  http.post('/api/signup', async ({ request }) => {
    const account = (await request.json()) as NewAccount
    requireAccount(account)
    if (store.people.some(({ email }) => email === emailOf(account.email)))
      return refusal(409, 'Este e-mail já tem uma conta.')
    const person = createPerson(account.name, account.email)
    store.session = { personId: person.id, workspaceId: null }
    return HttpResponse.json({ name: person.name }, { status: 201 })
  }),
  http.post('/api/organizations', async ({ request }) => {
    const person = requirePerson()
    const { kind, name } = (await request.json()) as NewOrganization
    if (store.members.some(({ personId }) => personId === person.id))
      return refusal(409, 'Você já participa de uma organização.')
    if (kind !== 'solo' && kind !== 'family')
      return refusal(422, 'Escolha como você vai usar o app.')
    if (!name.trim()) return refusal(422, 'Informe o nome da organização.')

    const organization = { id: crypto.randomUUID(), kind, name: name.trim() }
    store.organizations.push(organization)
    store.members.push({
      organizationId: organization.id,
      personId: person.id,
      role: 'owner',
    })
    if (kind === 'family')
      createWorkspace({
        kind: 'home',
        monthStartDay: 1,
        name: 'Casa',
        organizationId: organization.id,
        ownerId: null,
        split: {
          mode: 'equal',
          shares: [{ incomeCents: 0, personId: person.id }],
        },
      })
    createSeparateWorkspace(organization.id, person)
    const [first] = workspacesOf({ organization, person })
    store.session = { personId: person.id, workspaceId: first?.id ?? null }
    return HttpResponse.json({ name: organization.name }, { status: 201 })
  }),
  http.get('/api/invites/:id', ({ params }) => {
    const invite = requireInvite(params.id)
    return HttpResponse.json({
      email: invite.email,
      invitedByName:
        store.people.find(({ id }) => id === invite.invitedById)?.name ?? '',
      organizationName: organizationOf(invite.organizationId).name,
      role: invite.role,
      signedInAs: signedInPerson()?.email ?? null,
      status: inviteStatus(invite, today),
    })
  }),
  http.post('/api/invites/:id/accept', async ({ params, request }) => {
    const account = (await request.json()) as NewAccount
    const invite = requireInvite(params.id)
    const status = inviteStatus(invite, today)
    if (status !== 'pending') return refusal(409, closedInvites[status])
    if (signedInPerson())
      return refusal(409, 'Saia da conta atual para aceitar o convite.')
    requireAccount(account)
    if (emailOf(account.email) !== invite.email)
      return refusal(422, `Use o e-mail do convite: ${invite.email}.`)
    const existing = store.people.find(({ email }) => email === invite.email)
    if (store.members.some(({ personId }) => personId === existing?.id))
      return refusal(409, 'Este e-mail já participa de uma organização.')

    const organization = organizationOf(invite.organizationId)
    const person = existing ?? createPerson(account.name, account.email)
    const home = store.workspaces.find(
      ({ kind, organizationId }) =>
        kind === 'home' && organizationId === organization.id,
    )
    // Before the person joins, so that they are not told about themselves.
    if (home)
      notify(home, {
        description: `${person.name} agora participa de ${organization.name}.`,
        event: 'invite_accepted',
        href: '/settings/members',
        title: 'Convite aceito',
      })
    store.members.push({
      organizationId: organization.id,
      personId: person.id,
      role: invite.role,
    })
    if (invite.role === 'member')
      createSeparateWorkspace(organization.id, person)
    invite.status = 'accepted'
    const [first] = workspacesOf({ organization, person })
    store.session = { personId: person.id, workspaceId: first?.id ?? null }
    return HttpResponse.json({ name: person.name }, { status: 201 })
  }),
]
