import type {
  Day,
  Invite,
  InviteStatus,
  Organization,
  Role,
  Workspace,
} from './types.ts'

interface AccessInput {
  organization: Pick<Organization, 'id' | 'kind'>
  personId: string
  workspaces: readonly Workspace[]
}

/** The home of the family and the separate workspaces of the person. */
export const visibleWorkspaces = ({
  organization,
  personId,
  workspaces,
}: AccessInput): Workspace[] =>
  workspaces.filter(
    ({ kind, organizationId, ownerId }) =>
      organizationId === organization.id &&
      (kind === 'home' ? organization.kind === 'family' : ownerId === personId),
  )

export const canWrite = (role: Role): boolean => role !== 'viewer'

export const canManage = (role: Role): boolean => role === 'owner'

export const inviteStatus = (
  { expiresOn, status }: Pick<Invite, 'expiresOn' | 'status'>,
  today: Day,
): InviteStatus =>
  status === 'pending' && today > expiresOn ? 'expired' : status
