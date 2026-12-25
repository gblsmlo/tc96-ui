import type { CrmWidget1Props } from '@tc96/blocks/application/crm/widget/crm-widget-1'
import { activityClock, activityEntries } from './activity-entries.ts'

export const crmWidget1Args = {
  locale: 'pt-BR',
  ...activityClock,
  entries: activityEntries,
  title: 'Atividade recente',
} satisfies CrmWidget1Props
