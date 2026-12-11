import type {
  SupportQueue,
  SupportRule,
  SupportRuleRow,
  SupportStatus,
  SupportTicketSort,
} from './types'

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

export const defaultSupportPageSizeOptions: readonly number[] = [10, 20, 50]

/** The rows `supportRulesView` lists: each rule with its place in the evaluation order. */
export function supportRuleRowsOf(
  rules: readonly SupportRule[],
): SupportRuleRow[] {
  return rules.map((rule, index) => ({ ...rule, position: index + 1 }))
}
