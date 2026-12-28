import type { FinanceWidget17Props } from '@tc96/blocks/widgets/finance-widget/finance-widget-17'
import { avatarUrl } from '../../../../test-utils/avatar-url.ts'

export const financeWidget17Args = {
  delay: { goal: 'Viagem a Bariloche', months: 3 },
  format: { currency: 'BRL', locale: 'pt-BR' },
  free: 1200,
  name: 'Sofá novo',
  price: 4200,
  saving: { monthly: 600, months: 7 },
  title: 'Comprar o sofá agora?',
  voterId: 'helena',
  voters: [
    {
      id: 'helena',
      imageUrl: avatarUrl('Helena'),
      label: 'Helena',
      vote: 'for',
    },
    {
      id: 'rafael',
      imageUrl: avatarUrl('Rafael'),
      label: 'Rafael',
      vote: 'for',
    },
    { id: 'lia', imageUrl: avatarUrl('Lia'), label: 'Lia', vote: 'against' },
    { id: 'theo', imageUrl: avatarUrl('Theo'), label: 'Theo', vote: null },
  ],
} satisfies FinanceWidget17Props
