import { settingsAccount6Labels } from '@tc96/locales/pt-BR/blocks/settings/settings-account'
import { defineSettings, type StatusType } from '@tc96/patterns'

export const brl = { currency: 'BRL', locale: 'pt-BR' }

export const profile = { initials: 'AR' }

export const profileSettings = defineSettings({
  defaults: {
    'display-name': 'Ana Ribeiro',
    'job-title': 'Gerente de vendas',
  },
  fields: [
    { control: 'slot', id: 'avatar' },
    {
      control: 'input',
      description: 'Aparece nas menções e nas listas da equipe',
      id: 'display-name',
      title: 'Nome de exibição',
    },
    { control: 'input', id: 'job-title', title: 'Cargo' },
  ],
})

export const plan = {
  name: 'Profissional',
  price: 189.9,
  renewsOn: '15 dez 2026',
}

export const planUsage = [
  { id: 'users', label: 'Usuários', limit: 10, unit: 'usuários', used: 7 },
  { id: 'leads', label: 'Leads', limit: 5000, used: 3480 },
  { id: 'storage', label: 'Armazenamento', limit: 50, unit: 'GB', used: 18 },
]

export const invoiceStatuses = {
  failed: 'error',
  paid: 'success',
  pending: 'warning',
} as const satisfies Record<string, StatusType>

export const invoices: {
  amount: number
  date: string
  id: string
  status: keyof typeof invoiceStatuses
}[] = [
  { amount: 189.9, date: '15 nov 2026', id: 'inv-2026-11', status: 'paid' },
  { amount: 189.9, date: '15 out 2026', id: 'inv-2026-10', status: 'paid' },
  { amount: 189.9, date: '15 set 2026', id: 'inv-2026-09', status: 'failed' },
  { amount: 189.9, date: '15 dez 2026', id: 'inv-2026-12', status: 'pending' },
]

export const account = { email: 'ana@acme.com', sessionCount: 2 }

export const credits = {
  autoReload: { enabled: true, target: 500, threshold: 50 },
  balance: 312.4,
  monthlyLimit: 2000,
}

export const creditGrants = [
  {
    amount: 450,
    date: '2 dez 2026',
    expired: false,
    expiresAt: '2 dez 2027',
    id: 'grant-2026-12',
    remaining: 312.4,
  },
  {
    amount: 450,
    date: '14 out 2026',
    expired: false,
    expiresAt: '14 out 2027',
    id: 'grant-2026-10',
    remaining: 0,
  },
  {
    amount: 200,
    date: '20 nov 2025',
    expired: true,
    expiresAt: '20 nov 2026',
    id: 'grant-2025-11',
    remaining: 18.75,
  },
]

export const billingPeriod = {
  options: [
    {
      label: settingsAccount6Labels.currentPeriod('Dez 2026'),
      value: '2026-12',
    },
    { label: 'Nov 2026', value: '2026-11' },
    { label: 'Out 2026', value: '2026-10' },
  ],
  resetsOn: '1 jan 2027',
  total: 421.9,
  value: '2026-12',
}

export const usageGrouping = {
  options: [
    { label: 'Produto', value: 'product' },
    { label: 'Projeto', value: 'project' },
  ],
  value: 'product',
}

export const products = [
  {
    id: 'traces',
    included: 100_000,
    name: 'Traces',
    onDemandCost: 276.5,
    quantity: 412_300,
    unit: 'traces',
  },
  {
    id: 'logs',
    included: 50,
    name: 'Logs',
    onDemandCost: 91.3,
    quantity: 138,
    unit: 'GB',
  },
  {
    id: 'sandboxes',
    included: 20,
    name: 'Sandboxes',
    onDemandCost: 54.1,
    quantity: 71,
    unit: 'horas',
  },
] as const

export const dailyCosts = [
  { label: '1 dez', logs: 6.4, sandboxes: 3.1, traces: 18.2 },
  { label: '2 dez', logs: 7, sandboxes: 2.8, traces: 21.5 },
  { label: '3 dez', logs: 6.1, sandboxes: 4.6, traces: 19.8 },
  { label: '4 dez', logs: 3.2, sandboxes: 1, traces: 9.4 },
  { label: '5 dez', logs: 2.9, sandboxes: 0.8, traces: 8.7 },
  { label: '6 dez', logs: 7.9, sandboxes: 5.2, traces: 24.1 },
  { label: '7 dez', logs: 8.4, sandboxes: 4.9, traces: 26.3 },
  { label: '8 dez', logs: 7.2, sandboxes: 6.3, traces: 23.7 },
  { label: '9 dez', logs: 8.8, sandboxes: 5.5, traces: 25.9 },
  { label: '10 dez', logs: 7.5, sandboxes: 3.9, traces: 22.4 },
  { label: '11 dez', logs: 3.6, sandboxes: 1.2, traces: 10.1 },
  { label: '12 dez', logs: 3.1, sandboxes: 0.9, traces: 9.2 },
  { label: '13 dez', logs: 9.3, sandboxes: 6.8, traces: 27.8 },
  { label: '14 dez', logs: 9.9, sandboxes: 7.1, traces: 29.4 },
]
