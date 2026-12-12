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

/** The rows `supportRulesDefinition` lists: each rule with its place in the evaluation order. */
export function supportRuleRowsOf(
  rules: readonly SupportRule[],
): SupportRuleRow[] {
  return rules.map((rule, index) => ({ ...rule, position: index + 1 }))
}
