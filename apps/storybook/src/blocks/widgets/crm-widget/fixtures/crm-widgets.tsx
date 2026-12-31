import {
  ChartBarIcon,
  CurrencyDollarIcon,
  WalletIcon,
} from '@phosphor-icons/react'
import type { StatusType, WidgetProps, WidgetStat } from '@tc96/patterns'
import { propertyIcons } from '@tc96/primitives/lib/vocabulary'
import { avatarUrl } from '../../../../test-utils/avatar-url.ts'

const ContractIcon = propertyIcons.contract
const AmountIcon = propertyIcons.amount

export const crmControls = {
  include: [
    'density',
    'variant',
    'pending',
    'error',
  ] satisfies (keyof WidgetProps)[],
}

export const customer = {
  company: 'Acme Corp',
  email: 'ana.martins@acme.com',
  initials: 'AM',
  jobTitle: 'Diretora de Operações',
  name: 'Ana Martins',
  phone: '+14155550132',
  tags: ['Cliente', 'Decisora'],
}

export const deals = [
  {
    company: 'Acme Corp',
    closing: 'Fecha em 30 jun.',
    id: 'acme',
    name: 'Novo site',
    stage: { label: 'Negociação', status: 'warning' },
    value: 48000,
  },
  {
    company: 'Globex',
    closing: 'Fecha em 12 jul.',
    id: 'globex',
    name: 'Licença anual',
    stage: { label: 'Proposta', status: 'run' },
    value: 32500,
  },
  {
    company: 'Initech',
    closing: 'Fechado em 2 jun.',
    id: 'initech',
    name: 'Pacote de implantação',
    stage: { label: 'Ganho', status: 'success' },
    value: 12500.5,
  },
] satisfies {
  closing: string
  company: string
  id: string
  name: string
  stage: { label: string; status: StatusType }
  value: number
}[]

export const funnel = {
  stages: [
    {
      color: 'var(--chart-1)',
      count: 18,
      id: 'lead',
      label: 'Lead',
      value: 96000,
    },
    {
      color: 'var(--chart-2)',
      count: 11,
      id: 'qualified',
      label: 'Qualificado',
      value: 74500,
    },
    {
      color: 'var(--chart-3)',
      count: 6,
      id: 'proposal',
      label: 'Proposta',
      value: 52000,
    },
    {
      color: 'var(--chart-4)',
      count: 3,
      id: 'negotiation',
      label: 'Negociação',
      value: 31000,
    },
    {
      color: 'var(--chart-5)',
      count: 2,
      id: 'won',
      label: 'Ganho',
      value: 18400,
    },
  ],
  total: 271900,
}

export const contact = {
  avatarUrl: avatarUrl('Mara Alves'),
  email: 'mara.alves@northline.com.br',
  initials: 'MA',
  name: 'Mara Alves',
}

export const contactAlert = 'Retorno atrasado'

export const contactActions = [
  { id: 'open', label: 'Abrir contato' },
  { id: 'copy', label: 'Copiar email' },
]

export const contactStats: WidgetStat[] = [
  { id: 'deals', label: 'Negócios', value: '87' },
  { id: 'ticket', label: 'Ticket médio', value: 'R$ 7,2 mi' },
  { id: 'fund', label: 'Fundo total', value: 'R$ 415 mi' },
]

export const contactDeals = [
  {
    icon: <ChartBarIcon />,
    id: 'northline',
    label: 'Northline Ventures',
    value: 7840000,
  },
  {
    icon: <WalletIcon />,
    iconColor: 'var(--color-violet-500)',
    id: 'bluepeak',
    label: 'Bluepeak Capital',
    value: 3260000,
  },
  {
    icon: <CurrencyDollarIcon />,
    iconColor: 'var(--color-amber-500)',
    id: 'everfield',
    label: 'Everfield Equity',
    value: 1180000,
  },
]

export const interactions = [
  { calls: 2, label: 'Jul', meetings: 1, messages: 4, tasks: 1 },
  { calls: 1, label: 'Ago', meetings: 0, messages: 3, tasks: 2 },
  { calls: 3, label: 'Set', meetings: 1, messages: 6, tasks: 2 },
  { calls: 2, label: 'Out', meetings: 2, messages: 5, tasks: 3 },
  { calls: 4, label: 'Nov', meetings: 1, messages: 7, tasks: 2 },
  { calls: 3, label: 'Dez', meetings: 2, messages: 8, tasks: 4 },
]

export const relationshipStats: WidgetStat[] = [
  { id: 'deals', label: 'Negócios', value: '2' },
  { id: 'ticket', label: 'Ticket médio', value: 'R$ 13 mil' },
  { id: 'billed', label: 'Já trouxe', value: 'R$ 26 mil' },
]

export const relationshipDeals = [
  {
    icon: <ContractIcon />,
    id: 'annual',
    label: 'Contrato anual',
    value: 18600,
  },
  { icon: <ContractIcon />, id: 'rollout', label: 'Implantação', value: 7400 },
  { icon: <AmountIcon />, id: 'open', label: 'Em negociação', value: 9200 },
]

export const stages = ['Novo', 'Triagem', 'Reunião', 'Proposta', 'Negociação']

export const stageStats: WidgetStat[] = [
  { id: 'inStage', label: 'Na etapa', value: '12 dias' },
  { id: 'close', label: 'Atraso', value: '3 dias' },
]
