import {
  CarIcon,
  ForkKnifeIcon,
  HouseIcon,
  ShoppingCartIcon,
} from '@phosphor-icons/react'
import type { FinanceWidget16Props } from '@tc96/blocks/widgets/finance-widget/finance-widget-16'

export const financeWidget16Args = {
  categories: [
    {
      icon: <ShoppingCartIcon aria-hidden="true" />,
      id: 'market',
      label: 'Mercado',
    },
    {
      icon: <ForkKnifeIcon aria-hidden="true" />,
      id: 'restaurants',
      label: 'Restaurantes',
    },
    {
      icon: <CarIcon aria-hidden="true" />,
      id: 'transport',
      label: 'Transporte',
    },
    { icon: <HouseIcon aria-hidden="true" />, id: 'home', label: 'Casa' },
  ],
  expenses: [
    {
      amount: 86.4,
      categoryId: 'market',
      id: 'market',
      name: 'Mercado Central',
      note: 'Hoje, cartão final 4021',
      shared: true,
    },
    {
      amount: 5.75,
      categoryId: 'restaurants',
      id: 'coffee',
      name: 'Café da Esquina',
      note: 'Hoje, cartão final 4021',
      shared: false,
    },
    {
      amount: 32.9,
      id: 'ride',
      name: 'Corrida até o centro',
      note: 'Ontem, cartão final 7733',
    },
  ],
  format: { currency: 'BRL', locale: 'pt-BR' },
  title: 'Gastos para organizar',
} satisfies Omit<FinanceWidget16Props, 'onAnswer'>
