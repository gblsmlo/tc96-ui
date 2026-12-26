import type { FinanceWidget15Props } from '@tc96/blocks/widgets/finance-widget/finance-widget-15'

export const financeWidget15Args = {
  format: { currency: 'BRL', locale: 'pt-BR' },
  people: [
    { id: 'lia', label: 'Lia', left: 30, total: 80 },
    { id: 'theo', label: 'Theo', left: 52, total: 60 },
  ],
  request: {
    amount: 45,
    id: 'cinema',
    name: 'Lia',
    reason: 'Cinema de sábado',
  },
  title: 'Mesadas',
} satisfies FinanceWidget15Props
