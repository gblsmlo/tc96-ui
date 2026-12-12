import { supportRulesDefinition } from './support-rules-definition'
import { supportTicketsDefinition } from './support-tickets-definition'

export const supportViews = {
  rules: supportRulesDefinition,
  tickets: supportTicketsDefinition,
} as const
