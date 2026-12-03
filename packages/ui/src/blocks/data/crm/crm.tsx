import { CrmContacts } from './crm-contacts'
import { CrmLeads } from './crm-leads'
import type { CrmProps } from './types'

/**
 * The one CRM block: `context` picks the screen. `contacts` is the people and
 * companies list or table, picked by `variant`; `leads` is the leads board by
 * stage, owner or origin and the leads table, with saved views and a filter
 * menu.
 */
export function Crm(props: Readonly<CrmProps>) {
  switch (props.context) {
    case 'contacts':
      return <CrmContacts key="contacts" {...props} />
    case 'leads':
      return <CrmLeads key="leads" {...props} />
  }
}
