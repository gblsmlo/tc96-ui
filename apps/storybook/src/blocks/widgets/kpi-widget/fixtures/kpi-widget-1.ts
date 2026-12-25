import type { KpiWidget1Metric } from '@tc96/blocks/widgets/kpi-widget/kpi-widget-1'

export const metrics: KpiWidget1Metric[] = [
  {
    change: 0.084,
    description: 'Receita recorrente do mês',
    id: 'revenue',
    kind: 'currency',
    name: 'Receita',
    value: 482300,
  },
  {
    change: 0.032,
    description: 'Contas com atividade nos últimos 30 dias',
    id: 'customers',
    name: 'Clientes ativos',
    value: 1284,
  },
  {
    change: -0.006,
    description: 'Contas encerradas no mês',
    id: 'churn',
    kind: 'percent',
    name: 'Cancelamentos',
    value: 0.021,
  },
  {
    change: 0,
    description: 'Aguardando resposta da equipe',
    id: 'tickets',
    name: 'Tickets abertos',
    value: 37,
  },
]
