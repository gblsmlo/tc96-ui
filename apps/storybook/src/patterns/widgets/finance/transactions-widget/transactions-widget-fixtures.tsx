import {
  BriefcaseIcon,
  CoffeeIcon,
  HouseIcon,
  ShoppingCartIcon,
} from '@phosphor-icons/react'
import { IconFrame, type TransactionsWidgetProps } from '@tc96/patterns'
import { Badge } from '@tc96/primitives/badge'

export const transactionsWidgetArgs = {
  title: 'Recent transactions',
  transactions: [
    {
      amount: 4850,
      icon: (
        <IconFrame color="#059669" shape="rounded">
          <BriefcaseIcon aria-hidden="true" />
        </IconFrame>
      ),
      id: 'salary',
      meta: 'Salary · May 30',
      name: 'Northwind Labs',
      status: <Badge variant="success">Cleared</Badge>,
    },
    {
      amount: -1800,
      icon: (
        <IconFrame color="#2563eb" shape="rounded">
          <HouseIcon aria-hidden="true" />
        </IconFrame>
      ),
      id: 'rent',
      meta: 'Housing · May 31',
      name: 'Rent',
    },
    {
      amount: -86.4,
      icon: (
        <IconFrame color="#0d9488" shape="rounded">
          <ShoppingCartIcon aria-hidden="true" />
        </IconFrame>
      ),
      id: 'market',
      meta: 'Groceries · Jun 1',
      name: 'Whole Market',
    },
    {
      amount: -5.75,
      icon: (
        <IconFrame color="#b45309" shape="rounded">
          <CoffeeIcon aria-hidden="true" />
        </IconFrame>
      ),
      id: 'coffee',
      meta: 'Dining out · Jun 2',
      name: 'Corner Coffee',
      status: <Badge variant="secondary">Pending</Badge>,
    },
  ],
} satisfies TransactionsWidgetProps
