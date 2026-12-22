import type { SupportQueue, SupportStatus, SupportTicketSort } from './types'

export const supportTicketsQueues = [
  'platform',
  'billing',
  'authentication',
  'integrations',
] as const satisfies readonly SupportQueue[]

export const supportTicketsStatuses = [
  'open',
  'pending',
  'resolved',
] as const satisfies readonly SupportStatus[]

export const supportTicketsSorts = [
  'ticket',
  'requester',
  'queue',
  'priority',
  'sla',
  'status',
] as const satisfies readonly SupportTicketSort[]
