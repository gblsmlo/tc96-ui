import { defaultWidgetLoadLabels } from '../../shared/labels'
import type { CrmWidget8Labels } from './types'

export const defaultCrmWidget8Labels: CrmWidget8Labels = {
  ...defaultWidgetLoadLabels,
  action: 'Send proposal',
  activeFilters: (count) => `Filter interactions, ${count} selected`,
  calls: 'Calls',
  chart: 'Interactions by period',
  clearFilters: 'Clear filters',
  email: 'Email',
  empty: 'No interactions',
  errorTitle: 'Could not load the relationship',
  filter: 'Filter interactions',
  items: 'Deals',
  loading: 'Loading the relationship',
  meetings: 'Meetings',
  messages: 'Messages',
  phone: 'Call',
  stats: 'Summary',
  tasks: 'Tasks',
  whatsapp: 'WhatsApp',
}
