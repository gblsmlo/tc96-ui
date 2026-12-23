import { HttpResponse } from 'msw/http'
import { canManage, canWrite, visibleWorkspaces } from '../domain/access.ts'
import { formatMonth } from '../domain/format.ts'
import { startDayOf } from '../domain/months.ts'
import type {
  Day,
  Organization,
  Person,
  Role,
  Session,
  Workspace,
} from '../domain/types.ts'
import { today } from './records/today.ts'
import { store } from './store.ts'

/**
 * The answer of a refused request. MSW sends a thrown response, so the helpers
 * below throw it and a handler only writes the path that is allowed.
 */
export const refusal = (status: 401 | 403 | 404 | 409 | 422, message: string) =>
  HttpResponse.json({ message }, { status })

export interface SignedIn {
  organization: Organization
  person: Person
  role: Role
}

export interface InWorkspace extends SignedIn {
  /** The day the month of this workspace starts, for this person. */
  startDay: number
  workspace: Workspace
}

export function requirePerson(): Person {
  const person = store.people.find(({ id }) => id === store.session?.personId)
  if (!person) throw refusal(401, 'Entre na sua conta para continuar.')
  return person
}

/** 403 for a person with no organization: the app sends them to `/welcome`. */
export function requireSignedIn(): SignedIn {
  const person = requirePerson()
  const member = store.members.find(({ personId }) => personId === person.id)
  const organization = store.organizations.find(
    ({ id }) => id === member?.organizationId,
  )
  if (!member || !organization)
    throw refusal(403, 'Crie sua organização para começar.')
  return { organization, person, role: member.role }
}

/** For what only the owner does: invites, roles, members, reopening a month. */
export function requireOwner(): SignedIn {
  const signedIn = requireSignedIn()
  if (!canManage(signedIn.role))
    throw refusal(403, 'Só quem administra a organização pode fazer isso.')
  return signedIn
}

export const workspacesOf = ({
  organization,
  person,
}: Pick<SignedIn, 'organization' | 'person'>): Workspace[] =>
  visibleWorkspaces({
    organization,
    personId: person.id,
    workspaces: store.workspaces,
  })

type PathParams = Record<string, string | readonly string[] | undefined>

/** For the reads under `/api/workspaces/:workspaceId`. */
export function requireWorkspace({ workspaceId }: PathParams): InWorkspace {
  const signedIn = requireSignedIn()
  const workspace = requireFound(
    workspacesOf(signedIn).find(({ id }) => id === workspaceId),
    'Workspace não encontrado.',
  )
  return {
    ...signedIn,
    startDay: startDayOf(workspace, signedIn.person),
    workspace,
  }
}

/** For the writes under `/api/workspaces/:workspaceId`. */
export function requireWritable(params: PathParams): InWorkspace {
  const access = requireWorkspace(params)
  if (!canWrite(access.role)) throw refusal(403, 'Seu acesso é só de leitura.')
  return access
}

export function requireFound<T>(record: T | undefined, message: string): T {
  if (record === undefined) throw refusal(404, message)
  return record
}

/** Refuses a write that touches a transaction of a closed month. */
export function requireOpenMonth(
  { workspace }: Pick<InWorkspace, 'workspace'>,
  ...days: Day[]
) {
  const closing = store.closings.find(
    ({ end, start, workspaceId }) =>
      workspaceId === workspace.id &&
      days.some((day) => day >= start && day <= end),
  )
  if (closing)
    throw refusal(
      409,
      `${formatMonth(closing.month)} está fechado. Reabra o mês para mudar as transações dele.`,
    )
}

/** The session as the app reads it. */
export function sessionOf(): Session {
  const signedIn = requireSignedIn()
  const { organization, person, role } = signedIn
  const workspaces = workspacesOf(signedIn)
  const workspaceId = store.session?.workspaceId
  const workspace =
    workspaces.find(({ id }) => id === workspaceId) ?? workspaces[0]
  return {
    members: store.members
      .filter(({ organizationId }) => organizationId === organization.id)
      .flatMap((member) =>
        store.people
          .filter(({ id }) => id === member.personId)
          .map((found) => ({ ...found, role: member.role })),
      ),
    organization,
    person,
    role,
    today,
    workspaceId: requireFound(workspace, 'Workspace não encontrado.').id,
    workspaces,
  }
}
