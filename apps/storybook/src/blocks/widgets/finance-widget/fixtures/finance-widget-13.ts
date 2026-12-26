import type { FinanceWidget13Props } from '@tc96/blocks/widgets/finance-widget/finance-widget-13'

export const financeWidget13Args = {
  defaultMonths: 8,
  format: { currency: 'BRL', locale: 'pt-BR' },
  freeMonthly: 600,
  maxMonths: 18,
  saved: 600,
  target: 5400,
  title: 'Viagem',
  today: '2026-12-26',
} satisfies FinanceWidget13Props
