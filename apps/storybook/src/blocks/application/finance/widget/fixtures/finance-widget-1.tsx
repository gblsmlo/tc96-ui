import {
  CarIcon,
  ForkKnifeIcon,
  HouseIcon,
  ShoppingCartIcon,
} from '@phosphor-icons/react'
import type { FinanceWidget1Props } from '@tc96/blocks/application/finance/widget/finance-widget-1'

export const financeWidget1Args = {
  format: { currency: 'BRL', locale: 'pt-BR' },
  categories: [
    {
      color: '#2563eb',
      icon: <HouseIcon aria-hidden="true" />,
      id: 'housing',
      label: 'Moradia',
      limit: 1800,
      spent: 1800,
    },
    {
      color: '#0d9488',
      icon: <ShoppingCartIcon aria-hidden="true" />,
      id: 'groceries',
      label: 'Mercado',
      limit: 600,
      spent: 412.35,
    },
    {
      color: '#d97706',
      icon: <ForkKnifeIcon aria-hidden="true" />,
      id: 'dining',
      label: 'Restaurantes',
      limit: 250,
      spent: 318.4,
    },
    {
      color: '#7c3aed',
      icon: <CarIcon aria-hidden="true" />,
      id: 'transport',
      label: 'Transporte',
      limit: 300,
      spent: 146.2,
    },
  ],
  title: 'Orçamento do mês',
} satisfies FinanceWidget1Props
