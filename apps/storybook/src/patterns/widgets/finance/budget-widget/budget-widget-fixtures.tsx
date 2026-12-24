import {
  CarIcon,
  ForkKnifeIcon,
  HouseIcon,
  ShoppingCartIcon,
} from '@phosphor-icons/react'
import type { BudgetWidgetProps } from '@tc96/patterns'

export const budgetWidgetArgs = {
  categories: [
    {
      color: '#2563eb',
      icon: <HouseIcon aria-hidden="true" />,
      id: 'housing',
      label: 'Housing',
      limit: 1800,
      spent: 1800,
    },
    {
      color: '#0d9488',
      icon: <ShoppingCartIcon aria-hidden="true" />,
      id: 'groceries',
      label: 'Groceries',
      limit: 600,
      spent: 412.35,
    },
    {
      color: '#d97706',
      icon: <ForkKnifeIcon aria-hidden="true" />,
      id: 'dining',
      label: 'Dining out',
      limit: 250,
      spent: 318.4,
    },
    {
      color: '#7c3aed',
      icon: <CarIcon aria-hidden="true" />,
      id: 'transport',
      label: 'Transport',
      limit: 300,
      spent: 146.2,
    },
  ],
  title: 'Monthly budget',
} satisfies BudgetWidgetProps
