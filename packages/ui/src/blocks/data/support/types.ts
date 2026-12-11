import type { DataPriority } from '../shared/properties/data-priority'
import type {
  DataOptionAppearance,
  DataPerson,
} from '../shared/properties/types'

export type SupportQueue =
  | 'authentication'
  | 'billing'
  | 'integrations'
  | 'platform'

export type SupportPriority = DataPriority

export type SupportStatus = 'open' | 'pending' | 'resolved'

export type SupportSlaTone = 'breached' | 'closed' | 'healthy' | 'warning'

export type SupportTicketSort =
  | 'priority'
  | 'queue'
  | 'requester'
  | 'sla'
  | 'status'
  | 'ticket'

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

export type SupportRuleIcon = 'alert' | 'clock' | 'people' | 'sliders' | 'tag'

export interface SupportScope {
  label: string
  tone?: DataOptionAppearance['tone']
}

export interface SupportRule {
  condition: string
  description: string
  effect: string
  enabled: boolean
  icon: SupportRuleIcon
  id: string
  matches: number
  name: string
  scope: SupportScope
  /** The row opens the rule (reports `open`) only when `true`. */
  readonly openable?: boolean
}

/** A rule as `supportRulesView` lists it: `position` is its place in the evaluation order, starting at 1. */
export interface SupportRuleRow extends SupportRule {
  readonly position: number
}

export interface SupportTicketsPagination {
  /** The pages of the filtered tickets. */
  readonly pageCount: number
  /** The rows per page; Linhas por página shows it. */
  readonly pageSize: number
  /** The page sizes Linhas por página offers. */
  readonly pageSizeOptions: readonly number[]
  /** The filtered tickets across every page. */
  readonly total?: number
  /** Reports the page a pager button picks as a `page` state change. */
  readonly onPageChange: (page: number) => void
}

export interface SupportTicketsPartsOptions {
  /** The search text the search field shows; without it the toolbar has no search field. */
  readonly search?: string
  /** The pagination row below the table; without it there is none. */
  readonly pagination?: SupportTicketsPagination
}

export interface SupportRulesPartsOptions {
  /** Whether the order differs from the saved one: Restaurar ordem is enabled only then; without it the toolbar has no Restaurar ordem. */
  readonly orderChanged?: boolean
}
