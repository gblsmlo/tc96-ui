import {
  CarIcon,
  ForkKnifeIcon,
  HeartbeatIcon,
  HouseIcon,
  ShoppingCartIcon,
  TicketIcon,
} from '@phosphor-icons/react'
import type {
  RecordDialogFinance8House,
  RecordDialogFinance9Person,
} from '@tc96/blocks/records/record-dialog'
import type { PropertyOption } from '@tc96/patterns/properties/core'

export const householdExpenseCategories: readonly PropertyOption[] = [
  { icon: ShoppingCartIcon, label: 'Mercado', value: 'market' },
  { icon: ForkKnifeIcon, label: 'Restaurantes', value: 'restaurants' },
  { icon: CarIcon, label: 'Transporte', value: 'transport' },
  { icon: HouseIcon, label: 'Casa', value: 'home' },
  { icon: HeartbeatIcon, label: 'Saúde', value: 'health' },
  { icon: TicketIcon, label: 'Lazer', value: 'leisure' },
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
