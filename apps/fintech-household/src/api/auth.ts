import { queryOptions } from '@tanstack/react-query'
import type { OrganizationKind, Role } from '../domain/types.ts'
import { request, send } from './http.ts'

export interface NewAccount {
  email: string
  name: string
  password: string
}

export interface NewOrganization {
  kind: OrganizationKind
  name: string
}

export interface InviteView {
  email: string
  invitedByName: string
  organizationName: string
  role: Role
  status: 'accepted' | 'expired' | 'pending' | 'revoked'
  signedInAs: string | null
}

export const forgotPassword = (email: string) =>
  send<{ email: string }>('POST', '/api/password/forgot', { email })

export const resetPassword = (password: string) =>
  send<null>('POST', '/api/password/reset', { password })

export const signUp = (account: NewAccount) =>
  send<{ name: string }>('POST', '/api/signup', account)

export const createOrganization = (organization: NewOrganization) =>
  send<{ name: string }>('POST', '/api/organizations', organization)

export const inviteQuery = (inviteId: string) =>
  queryOptions({
    queryFn: ({ signal }) =>
      request<InviteView>(`/api/invites/${inviteId}`, { signal }),
    queryKey: ['invite', inviteId],
  })

export const acceptInvite = (inviteId: string, account: NewAccount) =>
  send<{ name: string }>('POST', `/api/invites/${inviteId}/accept`, account)
