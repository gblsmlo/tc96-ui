import type { CrmWidget2Props } from '@tc96/blocks/application/crm/widget/crm-widget-2'
import { activityClock, activityEntries } from './activity-entries.ts'

export const crmWidget2Args = {
  locale: 'pt-BR',
  ...activityClock,
  company: 'Acme Corp',
  email: 'ana.martins@acme.com',
  entries: activityEntries,
  jobTitle: 'Diretora de Operações',
  person: { id: 'ana', label: 'Ana Martins' },
  phone: '+1 415 555 0132',
  tags: [
    { id: 'customer', label: 'Cliente' },
    { id: 'decision-maker', label: 'Decisora' },
  ],
  whatsapp: '+1 415 555 0132',
} satisfies CrmWidget2Props
