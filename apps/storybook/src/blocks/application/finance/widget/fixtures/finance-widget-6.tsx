import {
  BriefcaseIcon,
  CoffeeIcon,
  HouseIcon,
  ShoppingCartIcon,
} from '@phosphor-icons/react'
import { IconFrame } from '@tc96/patterns'
import type { FinanceWidget6Props } from '@tc96/blocks/application/finance/widget/finance-widget-6'
import { Badge } from '@tc96/primitives/badge'

export const financeWidget6Args = {
  format: { currency: 'BRL', locale: 'pt-BR' },
  title: 'Transações recentes',
  transactions: [
    {
      amount: 4850,
      icon: (
        <IconFrame color="#059669" shape="rounded">
          <BriefcaseIcon aria-hidden="true" />
        </IconFrame>
      ),
      id: 'salary',
      meta: 'Salário · 30 mai.',
      name: 'Northwind Labs',
      status: <Badge variant="success">Compensada</Badge>,
    },
    {
      amount: -1800,
      icon: (
        <IconFrame color="#2563eb" shape="rounded">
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
        <IconFrame color="#0d9488" shape="rounded">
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
        <IconFrame color="#b45309" shape="rounded">
          <CoffeeIcon aria-hidden="true" />
        </IconFrame>
      ),
      id: 'coffee',
      meta: 'Restaurantes · 2 jun.',
      name: 'Café da Esquina',
      status: <Badge variant="secondary">Pendente</Badge>,
    },
  ],
} satisfies FinanceWidget6Props
