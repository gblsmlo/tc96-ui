import type { FinanceWidget14Props } from '@tc96/blocks/widgets/finance-widget/finance-widget-14'

export const financeWidget14Args = {
  format: { currency: 'BRL', locale: 'pt-BR' },
  people: [
    { id: 'camila', label: 'Camila', paid: 2140, share: 1800 },
    { id: 'rafael', label: 'Rafael', paid: 860, share: 1200 },
  ],
  title: 'Acerto da casa em dezembro',
} satisfies FinanceWidget14Props
