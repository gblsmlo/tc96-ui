import {
  CarIcon,
  ForkKnifeIcon,
  HeartbeatIcon,
  HouseIcon,
  ShoppingCartIcon,
  TicketIcon,
} from '@phosphor-icons/react'
import type { PropertyOption } from '@tc96/patterns/properties/core'

export const householdExpenseCategories: readonly PropertyOption[] = [
  { icon: ShoppingCartIcon, label: 'Mercado', value: 'market' },
  { icon: ForkKnifeIcon, label: 'Restaurantes', value: 'restaurants' },
  { icon: CarIcon, label: 'Transporte', value: 'transport' },
  { icon: HouseIcon, label: 'Casa', value: 'home' },
  { icon: HeartbeatIcon, label: 'Saúde', value: 'health' },
  { icon: TicketIcon, label: 'Lazer', value: 'leisure' },
]

export const household = {
  people: [
    { id: 'camila', label: 'Camila', percent: 60 },
    { id: 'rafael', label: 'Rafael', percent: 40 },
  ],
  selfId: 'rafael',
}
