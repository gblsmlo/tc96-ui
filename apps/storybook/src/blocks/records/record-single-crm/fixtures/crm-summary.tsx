import { PlusIcon } from '@phosphor-icons/react'
import type { CrmWidget8Props } from '@tc96/blocks/widgets/crm-widget/crm-widget-8'
import { fn } from 'storybook/test'
import { crmWidget8PtBr } from '../../../widgets/crm-widget/fixtures/crm-widget-8-texts.ts'

const labels = {
  ...crmWidget8PtBr.labels,
  chart: 'Interações por semana',
}

export const accountSummary = {
  email: 'contato@exemplo.com.br',
  phone: '+551155550100',
  whatsapp: '+551155550100',
  actionIcon: <PlusIcon />,
  labels: { ...labels, action: 'Nova oportunidade' },
  locale: 'pt-BR',
  onAction: fn(),
  onKindFilterChange: fn(),
  periods: [
    { calls: 1, label: '12/10', meetings: 0, messages: 3, tasks: 1 },
    { calls: 2, label: '19/10', meetings: 1, messages: 2, tasks: 1 },
    { calls: 1, label: '26/10', meetings: 0, messages: 4, tasks: 0 },
    { calls: 2, label: '02/11', meetings: 1, messages: 5, tasks: 2 },
    { calls: 1, label: '09/11', meetings: 1, messages: 4, tasks: 1 },
    { calls: 2, label: '16/11', meetings: 0, messages: 6, tasks: 2 },
  ],
  stats: [
    { id: 'open', label: 'Em aberto', value: 'R$ 66 mil' },
    { id: 'lastContact', label: 'Último contato', value: 'Hoje' },
  ],
  title: 'Situação da conta',
} satisfies CrmWidget8Props

export const contactSummary = {
  email: 'marta@exemplo.com.br',
  phone: '+551155550188',
  whatsapp: '+551155550188',
  actionIcon: <PlusIcon />,
  labels: { ...labels, action: 'Nova oportunidade' },
  locale: 'pt-BR',
  onAction: fn(),
  onKindFilterChange: fn(),
  periods: [
    { calls: 0, label: '12/10', meetings: 0, messages: 2, tasks: 0 },
    { calls: 1, label: '19/10', meetings: 1, messages: 1, tasks: 1 },
    { calls: 0, label: '26/10', meetings: 0, messages: 3, tasks: 0 },
    { calls: 1, label: '02/11', meetings: 1, messages: 3, tasks: 1 },
    { calls: 1, label: '09/11', meetings: 0, messages: 2, tasks: 0 },
    { calls: 1, label: '16/11', meetings: 0, messages: 4, tasks: 1 },
  ],
  stats: [
    { id: 'opportunities', label: 'Em aberto', value: '2' },
    { id: 'lastContact', label: 'Último contato', value: 'Hoje' },
  ],
  title: 'Relacionamento',
} satisfies CrmWidget8Props
