import {
  ChartBarIcon,
  CurrencyDollarIcon,
  WalletIcon,
} from '@phosphor-icons/react'
import type {
  CrmWidget5Contact,
  CrmWidget5Item,
  CrmWidget5Stat,
} from '@tc96/blocks/widgets/crm-widget/crm-widget-5'
import type { ReactElement } from 'react'
import { avatarUrl } from '../../../../test-utils/avatar-url.ts'

export const contact: CrmWidget5Contact = {
  avatarUrl: avatarUrl('Mara Alves'),
  email: 'mara.alves@northline.com.br',
  name: 'Mara Alves',
}

export const stats: CrmWidget5Stat[] = [
  { id: 'deals', label: 'Negócios', value: '87' },
  { id: 'ticket', label: 'Ticket médio', value: 'R$ 7,2 mi' },
  { id: 'fund', label: 'Fundo total', value: 'R$ 415 mi' },
]

export const items: Omit<CrmWidget5Item, 'icon'>[] = [
  {
    amount: 7840000,
    id: 'northline',
    label: 'Northline Ventures',
  },
  {
    amount: 3260000,
    color: 'var(--color-violet-500)',
    id: 'bluepeak',
    label: 'Bluepeak Capital',
  },
  {
    amount: 1180000,
    color: 'var(--color-amber-500)',
    id: 'everfield',
    label: 'Everfield Equity',
  },
]

const itemIcons: Readonly<Record<string, ReactElement>> = {
  bluepeak: <WalletIcon />,
  everfield: <CurrencyDollarIcon />,
  northline: <ChartBarIcon />,
}

export const withItemIcons = (found: readonly CrmWidget5Item[] = []) =>
  found.map((item) => ({ ...item, icon: itemIcons[item.id] }))
