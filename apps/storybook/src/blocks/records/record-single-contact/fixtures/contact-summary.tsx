import { formatAmount } from '@tc96/core/helpers/format'
import { propertyIcons } from '@tc96/primitives/lib/vocabulary'
import type { CrmWidget8Props } from '@tc96/blocks/widgets/crm-widget/crm-widget-8'
import { fn } from 'storybook/test'
import { crmWidget8PtBr } from '../../../widgets/crm-widget/fixtures/crm-widget-8-texts.ts'

const ContractIcon = propertyIcons.contract
const AmountIcon = propertyIcons.amount

const contractAmount = formatAmount(8500, {
  currency: 'BRL',
  locale: 'pt-BR',
  maximumFractionDigits: 0,
  style: 'currency',
})

const amounts = [
  { amount: 2550, icon: <AmountIcon />, id: 'received', label: 'Recebido' },
  { amount: 5950, icon: <AmountIcon />, id: 'open', label: 'Em aberto' },
  {
    amount: 8520,
    icon: <AmountIcon />,
    id: 'successFee',
    label: 'Êxito previsto',
  },
]

const summary = {
  labels: {
    ...crmWidget8PtBr.labels,
    chart: 'Interações por semana',
    items: 'Contratos e valores',
  },
  locale: 'pt-BR',
  onAction: fn(),
  onKindFilterChange: fn(),
  stats: [
    { id: 'contracts', label: 'Contratos', value: '1' },
    { id: 'ticket', label: 'Ticket médio', value: contractAmount },
    { id: 'billed', label: 'Faturado', value: contractAmount },
  ],
  title: 'Relacionamento',
} satisfies Partial<CrmWidget8Props>

export const personSummary = {
  ...summary,
  items: [
    {
      amount: 8500,
      icon: <ContractIcon />,
      id: 'fees',
      label: 'Honorários 2026/031',
    },
    ...amounts,
  ],
  periods: [
    { calls: 1, label: '12/10', meetings: 0, messages: 2, tasks: 0 },
    { calls: 0, label: '19/10', meetings: 0, messages: 3, tasks: 1 },
    { calls: 1, label: '26/10', meetings: 0, messages: 4, tasks: 0 },
    { calls: 2, label: '02/11', meetings: 0, messages: 2, tasks: 1 },
    { calls: 1, label: '09/11', meetings: 1, messages: 3, tasks: 1 },
    { calls: 2, label: '16/11', meetings: 0, messages: 4, tasks: 2 },
  ],
} satisfies CrmWidget8Props

export const companySummary = {
  ...summary,
  items: [
    {
      amount: 8500,
      icon: <ContractIcon />,
      id: 'advisory',
      label: 'Consultivo mensal 2026/018',
    },
    ...amounts,
  ],
  periods: [
    { calls: 1, label: '12/10', meetings: 1, messages: 3, tasks: 1 },
    { calls: 2, label: '19/10', meetings: 0, messages: 4, tasks: 2 },
    { calls: 1, label: '26/10', meetings: 0, messages: 2, tasks: 1 },
    { calls: 1, label: '02/11', meetings: 0, messages: 3, tasks: 1 },
    { calls: 0, label: '09/11', meetings: 1, messages: 2, tasks: 0 },
    { calls: 1, label: '16/11', meetings: 0, messages: 3, tasks: 2 },
  ],
} satisfies CrmWidget8Props
