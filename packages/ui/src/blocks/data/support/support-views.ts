import { supportRulesView } from './support-rules-view'
import { supportTicketsView } from './support-tickets-view'

export const supportViews = {
  rules: supportRulesView,
  tickets: supportTicketsView,
} as const
