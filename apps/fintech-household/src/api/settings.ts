import { queryOptions } from '@tanstack/react-query'
import { dayNumberOf } from '../domain/days.ts'
import type {
  Category,
  CategoryDirection,
  FinancialMonth,
  Invite,
  NotificationChannel,
  NotificationEvent,
  NotificationPreferences,
  Organization,
  OrganizationKind,
  Person,
  Role,
  Split,
  Tag,
  Workspace,
} from '../domain/types.ts'
import { request, send } from './http.ts'

export const startDayOptions = Array.from({ length: 28 }, (_, index) => ({
  label: `Dia ${index + 1}`,
  value: String(index + 1),
}))

/** `Seu mês vai de 5 a 4.` */
export const describeMonthDays = (
  subject: string,
  { end, start }: FinancialMonth,
): string =>
  dayNumberOf(start) === 1
    ? `${subject} vai do dia 1 ao último dia do mês.`
    : `${subject} vai de ${dayNumberOf(start)} a ${dayNumberOf(end)}.`

export const initialsOf = (name: string): string =>
  name
    .split(' ')
    .slice(0, 2)
    .map((part) => part.charAt(0))
    .join('')
    .toUpperCase()

export type ProfilePatch = Partial<
  Pick<Person, 'email' | 'monthStartDay' | 'name'>
>

export const updateProfile = (patch: ProfilePatch) =>
  send<Person>('PATCH', '/api/me', patch)

export const updateOrganization = (patch: {
  kind?: OrganizationKind
  name?: string
}) => send<Organization>('PATCH', '/api/organization', patch)

export const createWorkspace = (name: string) =>
  send<Workspace>('POST', '/api/workspaces', { name })

export interface SplitInput {
  mode: Split['mode']
  /** A null income keeps the one saved before. */
  shares: { incomeCents: number | null; personId: string }[]
}

export const updateWorkspace = (
  workspaceId: string,
  patch: { monthStartDay?: number; name?: string; split?: SplitInput },
) => send<Workspace>('PATCH', `/api/workspaces/${workspaceId}`, patch)

export interface MembersData {
  invites: Invite[]
  members: (Person & { role: Role })[]
}

export const membersQuery = (workspaceId: string) =>
  queryOptions({
    queryFn: ({ signal }) => request<MembersData>('/api/members', { signal }),
    queryKey: [workspaceId, 'members'],
  })

export const changeRole = (personId: string, role: Invite['role']) =>
  send<MembersData>('PATCH', `/api/members/${personId}`, { role })

export const removeMember = (personId: string) =>
  send<MembersData>('DELETE', `/api/members/${personId}`)

export const createInvite = (invite: Pick<Invite, 'email' | 'role'>) =>
  send<Invite>('POST', '/api/invites', invite)

export const resendInvite = (inviteId: string) =>
  send<Invite>('POST', `/api/invites/${inviteId}/resend`)

export const revokeInvite = (inviteId: string) =>
  send<Invite>('DELETE', `/api/invites/${inviteId}`)

export type CategoryWithUsage = Category & { transactionCount: number }

const workspacePath = (workspaceId: string) => `/api/workspaces/${workspaceId}`

export const categoriesQuery = (workspaceId: string) =>
  queryOptions({
    queryFn: ({ signal }) =>
      request<CategoryWithUsage[]>(`${workspacePath(workspaceId)}/categories`, {
        signal,
      }),
    queryKey: [workspaceId, 'categories'],
  })

export const createCategory = (
  workspaceId: string,
  category: {
    direction: CategoryDirection
    name: string
    parentId: string | null
  },
) =>
  send<Category>('POST', `${workspacePath(workspaceId)}/categories`, category)

export const updateCategory = (
  workspaceId: string,
  categoryId: string,
  patch: { archived?: boolean; name?: string },
) =>
  send<Category>(
    'PATCH',
    `${workspacePath(workspaceId)}/categories/${categoryId}`,
    patch,
  )

export type TagWithUsage = Tag & { transactionCount: number }

export type TagInput = Pick<Tag, 'colorClassName' | 'name'>

export const tagsQuery = (workspaceId: string) =>
  queryOptions({
    queryFn: ({ signal }) =>
      request<TagWithUsage[]>(`${workspacePath(workspaceId)}/tags`, {
        signal,
      }),
    queryKey: [workspaceId, 'tags'],
  })

export const createTag = (workspaceId: string, tag: TagInput) =>
  send<Tag>('POST', `${workspacePath(workspaceId)}/tags`, tag)

export const updateTag = (workspaceId: string, tagId: string, tag: TagInput) =>
  send<Tag>('PATCH', `${workspacePath(workspaceId)}/tags/${tagId}`, tag)

export const deleteTag = (workspaceId: string, tagId: string) =>
  send<null>('DELETE', `${workspacePath(workspaceId)}/tags/${tagId}`)

const preferencesPath = '/api/me/notification-preferences'

export const preferencesQuery = (workspaceId: string) =>
  queryOptions({
    queryFn: ({ signal }) =>
      request<NotificationPreferences>(preferencesPath, { signal }),
    queryKey: [workspaceId, 'notification-preferences'],
  })

export interface PreferenceChange {
  channel: NotificationChannel
  enabled: boolean
  event: NotificationEvent
}

export const savePreference = (change: PreferenceChange) =>
  send<NotificationPreferences>('PUT', preferencesPath, change)
