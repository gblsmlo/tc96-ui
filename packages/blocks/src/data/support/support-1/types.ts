import type { DataPriority } from '../../shared/properties/data-priority'
import type { DataPerson } from '../../shared/properties/types'

export type SupportQueue =
  'authentication' | 'billing' | 'integrations' | 'platform'

export type SupportPriority = DataPriority

export type SupportStatus = 'open' | 'pending' | 'resolved'

export type SupportSlaTone = 'breached' | 'closed' | 'healthy' | 'warning'

export type SupportTicketSort =
  'priority' | 'queue' | 'requester' | 'sla' | 'status' | 'ticket'

export type SupportPerson = DataPerson

export interface SupportRequester {
  company: string
  imageUrl?: string
  name: string
}

export interface SupportSla {
  caption: string
  dueInMinutes: number | null
  label: string
  tone: SupportSlaTone
}

export interface SupportTicket {
  code: string
  id: string
  opened: string
  ownerId: string | null
  priority: SupportPriority
  queue: SupportQueue
  requester: SupportRequester
  sla: SupportSla
  status: SupportStatus
  title: string
  /** The row opens the ticket (reports `open`) only when `true`. */
  readonly openable?: boolean
}

export interface SupportTicketsPartsOptions {
  /** The search text the search field shows; without it the toolbar has no search field. */
  readonly search?: string
}
