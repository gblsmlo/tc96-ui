import type { FinanceWidget2Props } from '@tc96/blocks/application/finance/widget/finance-widget-2'

export const financeWidget2Args = {
  format: { currency: 'BRL', locale: 'pt-BR' },
  data: [
    { expenses: 38200, income: 52400, label: 'mar.' },
    { expenses: 41650, income: 48900, label: 'abr.' },
    { expenses: 36980, income: 57300, label: 'mai.' },
  ],
  title: 'Fluxo de caixa',
} satisfies FinanceWidget2Props
