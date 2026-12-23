import { http, HttpResponse } from 'msw/http'
import type {
  PreferenceChange,
  ProfilePatch,
  SplitInput,
  TagInput,
} from '../../api/settings.ts'
import { addDays } from '../../domain/days.ts'
import type {
  Category,
  CategoryDirection,
  Invite,
  OrganizationKind,
  Workspace,
} from '../../domain/types.ts'
import {
  type InWorkspace,
  refusal,
  requireFound,
  requireOpenMonth,
  requireOwner,
  requirePerson,
  requireSignedIn,
  requireWorkspace,
  requireWritable,
  type SignedIn,
  workspacesOf,
} from '../access.ts'
import { withBudgetNotices } from '../notify.ts'
import { defaultPreferences } from '../records/notifications.ts'
import { today } from '../records/today.ts'
import { store } from '../store.ts'

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const inviteDays = 7

const same = (a: string, b: string) =>
  a.localeCompare(b, 'pt-BR', { sensitivity: 'accent' }) === 0

function requireName(value: unknown): string {
  const name = typeof value === 'string' ? value.trim() : ''
  if (!name) throw refusal(422, 'Informe um nome.')
  return name
}

function requireEmail(value: unknown): string {
  const email = typeof value === 'string' ? value.trim().toLowerCase() : ''
  if (!emailPattern.test(email)) throw refusal(422, 'Informe um e-mail válido.')
  return email
}

function requireStartDay(value: unknown): number {
  if (typeof value !== 'number' || !Number.isInteger(value))
    throw refusal(422, 'Escolha um dia de 1 a 28.')
  if (value < 1 || value > 28) throw refusal(422, 'Escolha um dia de 1 a 28.')
  return value
}

function requireRole(value: unknown): Invite['role'] {
  if (value !== 'member' && value !== 'viewer')
    throw refusal(422, 'Escolha o papel: Membro ou Leitura.')
  return value
}

const organizationMembers = ({
  organization,
}: Pick<SignedIn, 'organization'>) =>
  store.members.filter(
    ({ organizationId }) => organizationId === organization.id,
  )

const membersData = (signedIn: SignedIn) => ({
  invites: store.invites.filter(
    ({ organizationId, status }) =>
      organizationId === signedIn.organization.id && status === 'pending',
  ),
  members: organizationMembers(signedIn).flatMap(({ personId, role }) =>
    store.people
      .filter(({ id }) => id === personId)
      .map((person) => ({ ...person, role })),
  ),
})

function requireMember(signedIn: SignedIn, personId: unknown) {
  const member = requireFound(
    organizationMembers(signedIn).find(
      (candidate) => candidate.personId === personId,
    ),
    'Pessoa não encontrada.',
  )
  if (member.role === 'owner')
    throw refusal(409, 'Quem administra a organização não pode ser alterado.')
  return member
}

function removeWorkspaceRecords(workspaceIds: ReadonlySet<string>) {
  const kept = <T extends { workspaceId: string }>(records: T[]) =>
    records.filter(({ workspaceId }) => !workspaceIds.has(workspaceId))
  store.accounts = kept(store.accounts)
  store.budgetLines = kept(store.budgetLines)
  store.cards = kept(store.cards)
  store.categories = kept(store.categories)
  store.closings = kept(store.closings)
  store.goals = kept(store.goals)
  store.notifications = kept(store.notifications)
  store.tags = kept(store.tags)
  store.transactions = kept(store.transactions)
  store.workspaces = store.workspaces.filter(({ id }) => !workspaceIds.has(id))
}

function splitOf(signedIn: SignedIn, home: Workspace, input: SplitInput) {
  if (input.mode !== 'equal' && input.mode !== 'income')
    throw refusal(422, 'Escolha como dividir as despesas.')
  if (!input.shares.length) throw refusal(422, 'Escolha quem entra na divisão.')
  const members = organizationMembers(signedIn)
  const shares = input.shares.map(({ incomeCents, personId }) => {
    requireFound(
      members.find((member) => member.personId === personId),
      'Pessoa não encontrada.',
    )
    const before = home.split?.shares.find(
      (share) => share.personId === personId,
    )
    const income = incomeCents ?? before?.incomeCents ?? 0
    if (income < 0 || (input.mode === 'income' && income === 0))
      throw refusal(422, 'Informe a renda de cada pessoa da divisão.')
    return { incomeCents: income, personId }
  })
  return { mode: input.mode, shares }
}

function requireUniqueWorkspaceName(
  signedIn: SignedIn,
  name: string,
  id?: string,
) {
  if (
    workspacesOf(signedIn).some(
      (workspace) => workspace.id !== id && same(workspace.name, name),
    )
  )
    throw refusal(409, 'Já existe um workspace com esse nome.')
}

const transactionsOfWorkspace = ({ workspace }: InWorkspace) =>
  store.transactions.filter(({ workspaceId }) => workspaceId === workspace.id)

const categoriesOfWorkspace = ({ workspace }: InWorkspace) =>
  store.categories.filter(({ workspaceId }) => workspaceId === workspace.id)

function requireCategory(access: InWorkspace, id: unknown): Category {
  return requireFound(
    categoriesOfWorkspace(access).find((category) => category.id === id),
    'Categoria não encontrada.',
  )
}

function requireUniqueCategoryName(
  access: InWorkspace,
  {
    direction,
    id,
    name,
    parentId,
  }: Pick<Category, 'direction' | 'name' | 'parentId'> & { id?: string },
) {
  const taken = categoriesOfWorkspace(access).some(
    (category) =>
      category.id !== id &&
      category.direction === direction &&
      category.parentId === parentId &&
      same(category.name, name),
  )
  if (taken) throw refusal(409, 'Já existe uma categoria com esse nome.')
}

const requireTag = (access: InWorkspace, id: unknown) =>
  requireFound(
    store.tags.find(
      (tag) => tag.id === id && tag.workspaceId === access.workspace.id,
    ),
    'Tag não encontrada.',
  )

function tagInput(
  access: InWorkspace,
  { colorClassName, name }: TagInput,
  id?: string,
): TagInput {
  const trimmed = requireName(name)
  if (!colorClassName) throw refusal(422, 'Escolha uma cor.')
  const taken = store.tags.some(
    (tag) =>
      tag.id !== id &&
      tag.workspaceId === access.workspace.id &&
      same(tag.name, trimmed),
  )
  if (taken) throw refusal(409, 'Já existe uma tag com esse nome.')
  return { colorClassName, name: trimmed }
}

const preferencesOf = (personId: string) =>
  (store.notificationPreferences[personId] ??=
    structuredClone(defaultPreferences))

const profileHandlers = [
  http.patch('/api/me', async ({ request }) => {
    const person = requirePerson()
    const { email, monthStartDay, name } =
      (await request.json()) as ProfilePatch
    const patch: ProfilePatch = {}
    if (name !== undefined) patch.name = requireName(name)
    if (email !== undefined) {
      patch.email = requireEmail(email)
      if (
        store.people.some(
          (other) => other.id !== person.id && other.email === patch.email,
        )
      )
        throw refusal(409, 'Esse e-mail já é usado por outra pessoa.')
    }
    if (monthStartDay !== undefined)
      patch.monthStartDay = requireStartDay(monthStartDay)
    return HttpResponse.json(Object.assign(person, patch))
  }),
  http.get('/api/me/notification-preferences', () =>
    HttpResponse.json(preferencesOf(requirePerson().id)),
  ),
  http.put('/api/me/notification-preferences', async ({ request }) => {
    const { id } = requirePerson()
    const { channel, enabled, event } =
      (await request.json()) as PreferenceChange
    const preferences = preferencesOf(id)
    if (
      !preferences[event] ||
      !(channel in preferences[event]) ||
      typeof enabled !== 'boolean'
    )
      throw refusal(422, 'Aviso ou canal desconhecido.')
    preferences[event][channel] = enabled
    return HttpResponse.json(preferences)
  }),
]

const organizationHandlers = [
  http.patch('/api/organization', async ({ request }) => {
    const { organization, person } = requireOwner()
    const { kind, name } = (await request.json()) as {
      kind?: OrganizationKind
      name?: string
    }
    const record = requireFound(
      store.organizations.find(({ id }) => id === organization.id),
      'Organização não encontrada.',
    )
    if (name !== undefined) record.name = requireName(name)
    if (kind !== undefined && kind !== record.kind) {
      if (kind !== 'family')
        throw refusal(409, 'Uma família não volta a ser solo.')
      record.kind = 'family'
      store.workspaces.unshift({
        id: `ws-${crypto.randomUUID()}`,
        kind: 'home',
        monthStartDay: 1,
        name: 'Casa',
        organizationId: record.id,
        ownerId: null,
        split: {
          mode: 'equal',
          shares: [{ incomeCents: 0, personId: person.id }],
        },
      })
    }
    return HttpResponse.json(record)
  }),
  http.post('/api/workspaces', async ({ request }) => {
    const signedIn = requireSignedIn()
    if (signedIn.role === 'viewer')
      throw refusal(403, 'Seu acesso é só de leitura.')
    const name = requireName(((await request.json()) as Workspace).name)
    requireUniqueWorkspaceName(signedIn, name)
    const workspace: Workspace = {
      id: `ws-${crypto.randomUUID()}`,
      kind: 'separate',
      monthStartDay: null,
      name,
      organizationId: signedIn.organization.id,
      ownerId: signedIn.person.id,
      split: null,
    }
    store.workspaces.push(workspace)
    return HttpResponse.json(workspace, { status: 201 })
  }),
  http.patch('/api/workspaces/:workspaceId', async ({ params, request }) => {
    const access = requireWritable(params)
    const { monthStartDay, name, split } = (await request.json()) as {
      monthStartDay?: number
      name?: string
      split?: SplitInput
    }
    const { workspace } = access
    if (workspace.kind === 'home') requireOwner()
    else if (monthStartDay !== undefined || split !== undefined)
      throw refusal(422, 'Só a casa tem dia de início e divisão próprios.')

    const patch: Partial<Workspace> = {}
    if (name !== undefined) {
      patch.name = requireName(name)
      requireUniqueWorkspaceName(access, patch.name, workspace.id)
    }
    if (monthStartDay !== undefined)
      patch.monthStartDay = requireStartDay(monthStartDay)
    if (split !== undefined) patch.split = splitOf(access, workspace, split)
    return HttpResponse.json(Object.assign(workspace, patch))
  }),
]

const memberHandlers = [
  http.get('/api/members', () =>
    HttpResponse.json(membersData(requireSignedIn())),
  ),
  http.patch('/api/members/:personId', async ({ params, request }) => {
    const signedIn = requireOwner()
    const member = requireMember(signedIn, params.personId)
    member.role = requireRole(
      ((await request.json()) as { role: unknown }).role,
    )
    return HttpResponse.json(membersData(signedIn))
  }),
  http.delete('/api/members/:personId', ({ params }) => {
    const signedIn = requireOwner()
    const member = requireMember(signedIn, params.personId)
    store.members = store.members.filter((other) => other !== member)
    removeWorkspaceRecords(
      new Set(
        store.workspaces
          .filter(
            ({ organizationId, ownerId }) =>
              organizationId === member.organizationId &&
              ownerId === member.personId,
          )
          .map(({ id }) => id),
      ),
    )
    for (const { organizationId, split } of store.workspaces)
      if (split && organizationId === member.organizationId)
        split.shares = split.shares.filter(
          ({ personId }) => personId !== member.personId,
        )
    store.notifications = store.notifications.filter(
      ({ personId }) => personId !== member.personId,
    )
    return HttpResponse.json(membersData(signedIn))
  }),
  http.post('/api/invites', async ({ request }) => {
    const signedIn = requireOwner()
    const { organization, person } = signedIn
    if (organization.kind !== 'family')
      throw refusal(409, 'Só uma organização familiar tem membros.')
    const body = (await request.json()) as Partial<Invite>
    const email = requireEmail(body.email)
    const role = requireRole(body.role)
    const data = membersData(signedIn)
    if (data.members.some((member) => member.email === email))
      throw refusal(409, 'Essa pessoa já faz parte da família.')
    const invited = data.invites.find((invite) => invite.email === email)
    if (invited && invited.expiresOn >= today)
      throw refusal(409, 'Já existe um convite para esse e-mail.')
    if (invited) invited.status = 'revoked'
    const invite: Invite = {
      email,
      expiresOn: addDays(today, inviteDays),
      id: `invite-${crypto.randomUUID()}`,
      invitedById: person.id,
      organizationId: organization.id,
      role,
      sentOn: today,
      status: 'pending',
    }
    store.invites.push(invite)
    return HttpResponse.json(invite, { status: 201 })
  }),
  http.post('/api/invites/:id/resend', ({ params }) => {
    const invite = requireFound(
      membersData(requireOwner()).invites.find(({ id }) => id === params.id),
      'Convite não encontrado.',
    )
    invite.sentOn = today
    invite.expiresOn = addDays(today, inviteDays)
    return HttpResponse.json(invite)
  }),
  http.delete('/api/invites/:id', ({ params }) => {
    const invite = requireFound(
      membersData(requireOwner()).invites.find(({ id }) => id === params.id),
      'Convite não encontrado.',
    )
    invite.status = 'revoked'
    return HttpResponse.json(invite)
  }),
]

const categoryHandlers = [
  http.get('/api/workspaces/:workspaceId/categories', ({ params }) => {
    const access = requireWorkspace(params)
    const categories = categoriesOfWorkspace(access)
    const transactions = transactionsOfWorkspace(access)
    return HttpResponse.json(
      categories.map((category) => {
        const family = new Set([
          category.id,
          ...categories
            .filter(({ parentId }) => parentId === category.id)
            .map(({ id }) => id),
        ])
        return {
          ...category,
          transactionCount: transactions.filter(
            ({ categoryId }) => categoryId !== null && family.has(categoryId),
          ).length,
        }
      }),
    )
  }),
  http.post(
    '/api/workspaces/:workspaceId/categories',
    async ({ params, request }) => {
      const access = requireWritable(params)
      const body = (await request.json()) as {
        direction: CategoryDirection
        name: string
        parentId: string | null
      }
      const name = requireName(body.name)
      const parent = body.parentId
        ? requireCategory(access, body.parentId)
        : null
      if (parent?.parentId || parent?.archived)
        throw refusal(422, 'Essa categoria não aceita subcategorias.')
      const direction = parent?.direction ?? body.direction
      if (direction !== 'expense' && direction !== 'income')
        throw refusal(422, 'Escolha se é despesa ou receita.')
      const parentId = parent?.id ?? null
      requireUniqueCategoryName(access, { direction, name, parentId })
      const category: Category = {
        archived: false,
        direction,
        id: `cat-${crypto.randomUUID()}`,
        name,
        parentId,
        workspaceId: access.workspace.id,
      }
      store.categories.push(category)
      return HttpResponse.json(category, { status: 201 })
    },
  ),
  http.patch(
    '/api/workspaces/:workspaceId/categories/:id',
    async ({ params, request }) => {
      const access = requireWritable(params)
      const category = requireCategory(access, params.id)
      const { archived, name } = (await request.json()) as {
        archived?: boolean
        name?: string
      }
      if (name !== undefined) {
        const next = requireName(name)
        requireUniqueCategoryName(access, { ...category, name: next })
        category.name = next
      }
      if (archived !== undefined) {
        const related = categoriesOfWorkspace(access).filter(
          ({ id, parentId }) =>
            id === category.id ||
            parentId === category.id ||
            // A restored subcategory would stay hidden under an archived one.
            (!archived && id === category.parentId),
        )
        for (const record of related) record.archived = archived
      }
      return HttpResponse.json(category)
    },
  ),
]

const tagHandlers = [
  http.get('/api/workspaces/:workspaceId/tags', ({ params }) => {
    const access = requireWorkspace(params)
    const transactions = transactionsOfWorkspace(access)
    return HttpResponse.json(
      store.tags
        .filter(({ workspaceId }) => workspaceId === access.workspace.id)
        .map((tag) => ({
          ...tag,
          transactionCount: transactions.filter(({ tagIds }) =>
            tagIds.includes(tag.id),
          ).length,
        })),
    )
  }),
  http.post(
    '/api/workspaces/:workspaceId/tags',
    async ({ params, request }) => {
      const access = requireWritable(params)
      const tag = {
        ...tagInput(access, (await request.json()) as TagInput),
        id: `tag-${crypto.randomUUID()}`,
        workspaceId: access.workspace.id,
      }
      store.tags.push(tag)
      return HttpResponse.json(tag, { status: 201 })
    },
  ),
  http.patch(
    '/api/workspaces/:workspaceId/tags/:id',
    async ({ params, request }) => {
      const access = requireWritable(params)
      const tag = requireTag(access, params.id)
      const input = tagInput(access, (await request.json()) as TagInput, tag.id)
      return HttpResponse.json(Object.assign(tag, input))
    },
  ),
  http.delete('/api/workspaces/:workspaceId/tags/:id', ({ params }) => {
    const access = requireWritable(params)
    const tag = requireTag(access, params.id)
    const tagged = transactionsOfWorkspace(access).filter(({ tagIds }) =>
      tagIds.includes(tag.id),
    )
    requireOpenMonth(access, ...tagged.map(({ date }) => date))
    withBudgetNotices(access, () => {
      for (const transaction of tagged)
        transaction.tagIds = transaction.tagIds.filter((id) => id !== tag.id)
    })
    store.tags = store.tags.filter((other) => other !== tag)
    return HttpResponse.json(null)
  }),
]

export const settingsHandlers = [
  ...profileHandlers,
  ...organizationHandlers,
  ...memberHandlers,
  ...categoryHandlers,
  ...tagHandlers,
]
