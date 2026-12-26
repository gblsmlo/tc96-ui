import type { FinanceWidget12Props } from '@tc96/blocks/widgets/finance-widget/finance-widget-12'

export const financeWidget12Args = {
  format: { currency: 'BRL', locale: 'pt-BR' },
  parts: [
    { amount: 3940, id: 'bills', label: 'Contas fixas' },
    { amount: 2380, id: 'card', label: 'Cartão' },
    { amount: 1460, id: 'daily', label: 'Dia a dia' },
    { amount: 1250, id: 'goals', label: 'Guardar' },
    { amount: 770, highlighted: true, id: 'free', label: 'Livre' },
  ],
  title: 'Para onde vai o dinheiro de dezembro',
} satisfies FinanceWidget12Props
