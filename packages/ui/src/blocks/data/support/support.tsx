import { SupportRules } from './support-rules'
import { SupportTickets } from './support-tickets'
import type { SupportProps } from './types'

/**
 * The one collection block of the support domain, on the collection Data
 * Table. `context` picks what it lists: `tickets`, the ticket queue with its
 * SLA, filters, saved views and `ActionBar`, or `rules`, the routing rules in
 * evaluation order, reordered by drag. Controlled: it never filters, sorts,
 * pages or reorders its rows.
 */
export function Support(props: Readonly<SupportProps>) {
  switch (props.context) {
    case 'rules':
      return <SupportRules key="rules" {...props} />
    case 'tickets':
      return <SupportTickets key="tickets" {...props} />
  }
}
