import { defaultSettingsLoadLabels } from '../../shared/labels'
import type { SettingsWorkspace2Labels } from './types'

export const defaultSettingsWorkspace2Labels: SettingsWorkspace2Labels = {
  ...defaultSettingsLoadLabels,
  errorTitle: 'Could not load the members',
  loading: 'Loading members',
  actions: (name) => `Actions for ${name}`,
  invitationMeta: (role, sent) => `${role} · Sent ${sent}`,
  invitationsTitle: 'Pending invitations',
  invite: 'Invite members',
  memberRole: (name) => `Role of ${name}`,
  owner: 'Owner',
  pending: 'Pending',
  removeMember: 'Remove from workspace',
  resendInvitation: 'Resend invitation',
  revokeInvitation: 'Revoke invitation',
  seats: (used, limit, plan) =>
    `${used} of ${limit} seats used on the ${plan} plan.`,
  title: 'Members',
}
