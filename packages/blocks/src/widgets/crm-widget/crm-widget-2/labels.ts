import type { CrmWidget2Labels } from './types'

export const defaultCrmWidget2Labels: Omit<
  CrmWidget2Labels,
  'errorDescription' | 'retry'
> = {
  activities: 'Recent activity',
  email: 'Email',
  empty: 'No activities',
  errorTitle: 'Could not load the contact',
  loading: 'Loading the contact',
  phone: 'Call',
  whatsapp: 'WhatsApp',
}
