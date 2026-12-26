import type { FinanceWidget9Props } from '@tc96/blocks/widgets/finance-widget/finance-widget-9'

export const financeWidget9Args = {
  change: 0.2631,
  changeFormat: { locale: 'pt-BR', style: 'percent' },
  data: [
    { label: 'dez.', value: 38200 },
    { label: 'jan.', value: 39950 },
    { label: 'fev.', value: 37810 },
    { label: 'mar.', value: 42400 },
    { label: 'abr.', value: 44890 },
    { label: 'mai.', value: 48250.75 },
  ],
  format: { currency: 'BRL', locale: 'pt-BR' },
  title: 'Saldo total',
  value: 48250.75,
} satisfies FinanceWidget9Props
