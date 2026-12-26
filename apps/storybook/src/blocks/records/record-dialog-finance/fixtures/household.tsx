import {
  CarIcon,
  ForkKnifeIcon,
  HeartbeatIcon,
  HouseIcon,
  ShoppingCartIcon,
  TicketIcon,
} from '@phosphor-icons/react'
import type {
  RecordDialogFinance8Category,
  RecordDialogFinance8House,
} from '@tc96/blocks/records/record-dialog-finance/record-dialog-finance-8'
import type { RecordDialogFinance9Person } from '@tc96/blocks/records/record-dialog-finance/record-dialog-finance-9'

export const householdExpenseCategories: readonly RecordDialogFinance8Category[] =
  [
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
    {
      icon: <HeartbeatIcon aria-hidden="true" />,
      id: 'health',
      label: 'Saúde',
    },
    { icon: <TicketIcon aria-hidden="true" />, id: 'leisure', label: 'Lazer' },
  ]

export const household: RecordDialogFinance8House = {
  people: [
    { id: 'camila', label: 'Camila', percent: 60 },
    { id: 'rafael', label: 'Rafael', percent: 40 },
  ],
  selfId: 'rafael',
}

export const householdIncomes: readonly RecordDialogFinance9Person[] = [
  { id: 'camila', incomeCents: 588_000, label: 'Camila' },
  { id: 'rafael', incomeCents: 392_000, label: 'Rafael' },
]
