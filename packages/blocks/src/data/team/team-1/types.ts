import type { DataPriority } from '../../shared/properties/data-priority'
import type { DataOptionAppearance } from '../../shared/properties/types'

export type TeamPresence = 'away' | 'offline' | 'online'

export type TeamPriority = DataPriority

export interface TeamPerson {
  id: string
  imageUrl?: string
  label: string
}

export interface TeamRole {
  label: string
  tone?: DataOptionAppearance['tone']
}

export interface TeamTeam {
  members: TeamPerson[]
  name: string
}

/** A member as `team1Definition` lists it. */
export interface TeamMember {
  activity: number
  email: string
  id: string
  imageUrl?: string
  isCurrentUser?: boolean
  joined: string
  lastSeen: string
  location: string
  name: string
  /** The row opens the member (reports `open`) only when `true`. */
  openable?: boolean
  presence: TeamPresence
  priority: TeamPriority
  rating: number
  role: TeamRole
  team: TeamTeam
}

export interface TeamPartsOptions {
  /** The state of Mostrar membros pausados; without it the toolbar has no switch. */
  readonly showPaused?: boolean
}
