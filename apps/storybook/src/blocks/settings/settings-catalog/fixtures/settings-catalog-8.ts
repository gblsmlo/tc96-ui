import { BankIcon, type Icon, WalletIcon } from '@phosphor-icons/react'
import type { CalendarDate } from '@tc96/core/helpers/calendar-date'

interface Account {
  icon: Icon
  id: string
  isDefault: boolean
  name: string
  openingBalance: number
  openingOn: CalendarDate
  type: 'bank' | 'cash'
}

export const accounts: Account[] = [
  {
    icon: BankIcon,
    id: 'acc-itau',
    isDefault: true,
    name: 'Itaú corrente',
    openingBalance: 12500.5,
    openingOn: { day: 1, month: 1, year: 2026 },
    type: 'bank',
  },
  {
    icon: BankIcon,
    id: 'acc-nubank',
    isDefault: false,
    name: 'Nubank PJ',
    openingBalance: 3200,
    openingOn: { day: 15, month: 1, year: 2026 },
    type: 'bank',
  },
  {
    icon: WalletIcon,
    id: 'acc-caixa',
    isDefault: false,
    name: 'Caixa do escritório',
    openingBalance: 850,
    openingOn: { day: 1, month: 2, year: 2026 },
    type: 'cash',
  },
]

export const archivedAccounts: Account[] = [
  {
    icon: BankIcon,
    id: 'acc-antigo',
    isDefault: false,
    name: 'Banco antigo',
    openingBalance: 0,
    openingOn: { day: 1, month: 6, year: 2025 },
    type: 'bank',
  },
]
