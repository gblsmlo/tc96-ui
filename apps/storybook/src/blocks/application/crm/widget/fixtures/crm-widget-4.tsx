import type { CrmWidget4Props } from '@tc96/blocks/application/crm/widget/crm-widget-4'

export const crmWidget4Args = {
  format: { currency: 'BRL', locale: 'pt-BR' },
  stages: [
    { count: 18, id: 'lead', label: 'Lead', value: 96000 },
    { count: 11, id: 'qualified', label: 'Qualificado', value: 74500 },
    { count: 6, id: 'proposal', label: 'Proposta', value: 52000 },
    { count: 3, id: 'negotiation', label: 'Negociação', value: 31000 },
    { count: 2, id: 'won', label: 'Ganho', value: 18400 },
  ],
  title: 'Funil de vendas',
} satisfies CrmWidget4Props
