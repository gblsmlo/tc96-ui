import type { SettingsLoadLabels, SettingsLoadProps } from '../../shared/types'
/** A choice of the role select. */
export interface SettingsWorkspace2Role {
  /** Text shown for the role. */
  label: string
  /** Value reported when the role is picked. */
  value: string
}

/** A member of the workspace. */
export interface SettingsWorkspace2Member {
  /** Email shown under the name. */
  email: string
  /** Identifies the member in the callbacks. */
  id: string
  /** Initials shown in the avatar. */
  initials: string
  /** Name shown for the member. */
  name: string
  /** Value of the member role; a member with the owner role has no select. */
  role: string
}

/** A pending invitation. */
export interface SettingsWorkspace2Invitation {
  /** Email the invitation was sent to. */
  email: string
  /** Identifies the invitation in the callbacks. */
  id: string
  /** Label of the role offered. */
  role: string
  /** When the invitation was sent, already formatted for display. */
  sent: string
  /** Text of the badge, such as an expired invitation; `labels.pending` when omitted. */
  status?: string
}

/** The seat limit of the plan. */
export interface SettingsWorkspace2Seats {
  /** Seats the plan includes. */
  limit: number
  /** Name of the plan. */
  plan: string
}

/** Action ids that `onMemberAction` reports. */
export type SettingsWorkspace2MemberAction = 'remove'

/** Action ids that `onInvitationAction` reports. */
export type SettingsWorkspace2InvitationAction = 'resend' | 'revoke'

/** The texts of the block; every key has an English default. */
export interface SettingsWorkspace2Labels extends SettingsLoadLabels {
  actions: (name: string) => string
  invitationMeta: (role: string, sent: string) => string
  invitationsTitle: string
  invite: string
  memberRole: (name: string) => string
  owner: string
  pending: string
  removeMember: string
  resendInvitation: string
  revokeInvitation: string
  seats: (used: number, limit: number, plan: string) => string
  title: string
}

/** Props of SettingsWorkspace2. */
export interface SettingsWorkspace2Props extends SettingsLoadProps {
  /** Merged into the root element's classes. */
  className?: string
  /** The pending invitations, listed after the members. */
  invitations: SettingsWorkspace2Invitation[]
  /** Overrides the English texts of the block; keys left out keep their defaults. */
  labels?: Partial<SettingsWorkspace2Labels>
  /** The members to list. */
  members: SettingsWorkspace2Member[]
  /** Called with the id of the invitation and the action picked in its row menu. */
  onInvitationAction?: (
    invitationId: string,
    action: SettingsWorkspace2InvitationAction,
  ) => void
  /**
   * Called when the invite button is clicked. Without it the button is not
   * rendered.
   */
  onInvite?: () => void
  /** Called with the id of the member and the action picked in its row menu. */
  onMemberAction?: (
    memberId: string,
    action: SettingsWorkspace2MemberAction,
  ) => void
  /**
   * Called with the member id and the role value when another role is picked.
   * The select shows `member.role`, so a refused change leaves it as it was.
   * Without it the role is text.
   */
  onRoleChange?: (memberId: string, role: string) => void
  /** Value of the role that cannot be changed or removed. */
  ownerRole?: string
  /** The choices of each member role select. */
  roles: SettingsWorkspace2Role[]
  /** The seat limit; the used-seats text is not rendered when omitted. */
  seats?: SettingsWorkspace2Seats
}
