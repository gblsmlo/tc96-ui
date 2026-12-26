import {
  BriefcaseIcon,
  ForkKnifeIcon,
  HouseIcon,
  ShoppingCartIcon,
} from '@phosphor-icons/react'
import { IconFrame } from '@tc96/patterns'
import type { FinanceWidget6Props } from '@tc96/blocks/widgets/finance-widget/finance-widget-6'
import { Badge } from '@tc96/primitives/badge'

export const financeWidget6Args = {
  format: { currency: 'BRL', locale: 'pt-BR' },
  title: 'Transações recentes',
  transactions: [
    {
      amount: 4850,
      icon: (
        <IconFrame color="var(--primary)" shape="rounded">
          <BriefcaseIcon aria-hidden="true" />
        </IconFrame>
      ),
      id: 'salary',
      meta: 'Salário · 30 mai.',
      name: 'Northwind Labs',
    },
    {
      amount: -1800,
      icon: (
        <IconFrame color="var(--primary)" shape="rounded">
          <HouseIcon aria-hidden="true" />
        </IconFrame>
      ),
      id: 'rent',
      meta: 'Moradia · 31 mai.',
      name: 'Aluguel',
    },
    {
      amount: -86.4,
      icon: (
        <IconFrame color="var(--primary)" shape="rounded">
          <ShoppingCartIcon aria-hidden="true" />
        </IconFrame>
      ),
      id: 'market',
      meta: 'Mercado · 1 jun.',
      name: 'Mercado Central',
    },
    {
      amount: -5.75,
      icon: (
        <IconFrame color="var(--primary)" shape="rounded">
          <ForkKnifeIcon aria-hidden="true" />
        </IconFrame>
      ),
      id: 'coffee',
      meta: 'Restaurantes · 2 jun.',
      name: 'Café da Esquina',
      status: <Badge variant="secondary">Pendente</Badge>,
    },
  ],
} satisfies FinanceWidget6Props
