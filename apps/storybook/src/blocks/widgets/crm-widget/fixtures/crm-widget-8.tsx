import { propertyIcons } from '@tc96/primitives/lib/vocabulary'
import type { CrmWidget8Props } from '@tc96/blocks/widgets/crm-widget/crm-widget-8'
import { fn } from 'storybook/test'

const ContractIcon = propertyIcons.contract
const AmountIcon = propertyIcons.amount

export const crmWidget8Args = {
  email: 'marta@exemplo.com.br',
  phone: '+551155550188',
  whatsapp: '+551155550188',
  items: [
    {
      amount: 18600,
      icon: <ContractIcon />,
      id: 'annual',
      label: 'Contrato anual',
    },
    {
      amount: 7400,
      icon: <ContractIcon />,
      id: 'rollout',
      label: 'Implantação',
    },
    {
      amount: 9200,
      icon: <AmountIcon />,
      id: 'open',
      label: 'Em negociação',
    },
  ],
  onAction: fn(),
  onKindFilterChange: fn(),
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
} satisfies CrmWidget8Props
