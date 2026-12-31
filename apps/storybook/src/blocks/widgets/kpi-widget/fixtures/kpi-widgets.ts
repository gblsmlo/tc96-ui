import type { AmountFormatOptions } from '@tc96/core/helpers/format'

export const metrics: {
  change: number
  description: string
  format: AmountFormatOptions
  id: string
  initials: string
  name: string
  value: number
}[] = [
  {
    change: 0.084,
    description: 'Receita recorrente do mês',
    format: { currency: 'BRL', style: 'currency' },
    id: 'revenue',
    initials: 'R',
    name: 'Receita',
    value: 482300,
  },
  {
    change: 0.032,
    description: 'Contas com atividade nos últimos 30 dias',
    format: { style: 'decimal' },
    id: 'customers',
    initials: 'CA',
    name: 'Clientes ativos',
    value: 1284,
  },
  {
    change: -0.006,
    description: 'Contas encerradas no mês',
    format: { maximumFractionDigits: 1, style: 'percent' },
    id: 'churn',
    initials: 'C',
    name: 'Cancelamentos',
    value: 0.021,
  },
  {
    change: 0,
    description: 'Aguardando resposta da equipe',
    format: { style: 'decimal' },
    id: 'tickets',
    initials: 'TA',
    name: 'Tickets abertos',
    value: 37,
  },
]
