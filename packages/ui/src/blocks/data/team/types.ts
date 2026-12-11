import type { DataPriority } from '../shared/properties/data-priority'
import type { DataOptionAppearance } from '../shared/properties/types'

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

/** A member as `teamView` lists it. */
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
  /** The page on screen, from 1; 1 by default. */
  readonly page?: number
  /** Without it the footer draws no pagination. */
  readonly pageCount?: number
  /** Rows per page; with `total`, the footer shows the visible range. */
  readonly pageSize?: number
  /** The choices of Linhas por página; `pageSize` joins them when it is not listed. */
  readonly pageSizeOptions: readonly number[]
  /** The state of Mostrar membros pausados; without it the toolbar has no switch. */
  readonly showPaused?: boolean
  /** Members across every page. */
  readonly total?: number
}
