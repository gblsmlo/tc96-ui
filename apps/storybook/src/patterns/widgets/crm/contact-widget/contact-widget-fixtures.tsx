import type { ContactWidgetProps } from '@tc96/patterns'
import { activityClock, activityEntries } from '../activity-entries.ts'

export const contactWidgetArgs = {
  ...activityClock,
  company: 'Acme Corp',
  email: 'ana.martins@acme.com',
  entries: activityEntries,
  jobTitle: 'Head of Operations',
  person: { id: 'ana', label: 'Ana Martins' },
  phone: '+1 415 555 0132',
  tags: [
    { id: 'customer', label: 'Customer' },
    { id: 'decision-maker', label: 'Decision maker' },
  ],
  whatsapp: '+1 415 555 0132',
} satisfies ContactWidgetProps
