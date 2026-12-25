import type { FinanceWidget3Props } from '@tc96/blocks/application/finance/widget/finance-widget-3'

export const financeWidget3Args = {
  format: { currency: 'BRL', locale: 'pt-BR' },
  statuses: [
    { count: 18, id: 'paid', label: 'Pagas', tone: 'success', value: 64200 },
    { count: 7, id: 'due', label: 'A vencer', tone: 'warning', value: 23850 },
    {
      count: 3,
      id: 'overdue',
      label: 'Vencidas',
      tone: 'destructive',
      value: 9400,
    },
    { count: 4, id: 'draft', label: 'Rascunhos', tone: 'info', value: 6100 },
  ],
  title: 'Faturas',
} satisfies FinanceWidget3Props
