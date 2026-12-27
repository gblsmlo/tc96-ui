import { propertyIcons } from '@tc96/primitives/lib/vocabulary'
import type { CrmWidget8Props } from '@tc96/blocks/widgets/crm-widget/crm-widget-8'
import type { ReactElement } from 'react'

const ContractIcon = propertyIcons.contract
const AmountIcon = propertyIcons.amount

const itemIcons: Readonly<Record<string, ReactElement>> = {
  annual: <ContractIcon />,
  open: <AmountIcon />,
  rollout: <ContractIcon />,
}

export const withDealIcons = (found: CrmWidget8Props['items'] = []) =>
  found.map((item) => ({ ...item, icon: itemIcons[item.id] }))

const items: Omit<NonNullable<CrmWidget8Props['items']>[number], 'icon'>[] = [
  {
    amount: 18600,
    id: 'annual',
    label: 'Contrato anual',
  },
  {
    amount: 7400,
    id: 'rollout',
    label: 'Implantação',
  },
  {
    amount: 9200,
    id: 'open',
    label: 'Em negociação',
  },
]

const withoutItems = {
  email: 'marta@exemplo.com.br',
  phone: '+551155550188',
  whatsapp: '+551155550188',
  periods: [
    { calls: 2, label: 'Jul', meetings: 1, messages: 4, tasks: 1 },
    { calls: 1, label: 'Ago', meetings: 0, messages: 3, tasks: 2 },
    { calls: 3, label: 'Set', meetings: 1, messages: 6, tasks: 2 },
    { calls: 2, label: 'Out', meetings: 2, messages: 5, tasks: 3 },
    { calls: 4, label: 'Nov', meetings: 1, messages: 7, tasks: 2 },
    { calls: 3, label: 'Dez', meetings: 2, messages: 8, tasks: 4 },
  ],
  stats: [
    { id: 'deals', label: 'Negócios', value: '2' },
    { id: 'ticket', label: 'Ticket médio', value: 'R$ 13 mil' },
    { id: 'billed', label: 'Já trouxe', value: 'R$ 26 mil' },
  ],
  title: 'Relacionamento',
} satisfies Partial<CrmWidget8Props>

export const crmWidget8Data = { ...withoutItems, items }
