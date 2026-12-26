import { WifiHighIcon } from '@phosphor-icons/react'
import type { FinanceWidget11Props } from '@tc96/blocks/widgets/finance-widget/finance-widget-11'

export const financeWidget11Args = {
  daysLeft: 6,
  due: {
    amount: 189.9,
    icon: <WifiHighIcon aria-hidden="true" />,
    id: 'internet',
    name: 'Internet',
    note: 'Venceu dia 20',
    overdue: true,
  },
  format: { currency: 'BRL', locale: 'pt-BR' },
  free: 770,
  title: 'Livre até 31 de dezembro',
} satisfies FinanceWidget11Props
