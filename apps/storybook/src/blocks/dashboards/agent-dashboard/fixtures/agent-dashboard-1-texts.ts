import type { AgentDashboard1Labels } from '@tc96/blocks/dashboards/agent-dashboard/agent-dashboard-1/types'
import {
  propertyLabels,
  stateLabels,
  statusLabels,
} from '../../../../config/vocabulary.ts'

const labels: AgentDashboard1Labels = {
  agentsTitle: 'Agentes',
  columnActions: 'Ações',
  columnAgent: 'Agente',
  columnCost: 'Custo',
  columnP95Duration: 'Duração p95',
  columnRuns: 'Execuções',
  columnStatus: propertyLabels.status,
  columnSuccessRate: 'Taxa de sucesso',
  description:
    'Execuções, duração e custo de todos os agentes, contra o período anterior.',
  emptyDescription:
    'Os números aparecem aqui depois da primeira execução de um agente.',
  emptyTitle: 'Nenhuma execução ainda',
  errorDescription: 'Tente novamente em instantes.',
  errorTitle: 'Não foi possível carregar as análises',
  export: 'Exportar',
  indicators: 'Indicadores',
  kpiAverageDuration: 'Duração média',
  kpiCost: 'Custo',
  kpiRuns: 'Execuções',
  kpiSuccessRate: 'Taxa de sucesso',
  loading: 'Carregando análises dos agentes',
  modelsLabel: 'Participação de cada modelo no custo do período',
  modelsSummary: (items) =>
    items.map((item) => `${item.label}: ${item.total}`).join('; '),
  modelsTitle: 'Custo por modelo',
  noAgents: 'Nenhum agente no workspace',
  noData: 'Sem dados',
  period: 'Período',
  retry: 'Tentar novamente',
  rowActionsFor: (agent) => `Ações de ${agent}`,
  runsLabel: 'Execuções por dia e por status',
  runsSummary: (items) =>
    items.map((item) => `${item.label}: ${item.total}`).join('; '),
  runsTitle: 'Execuções por dia',
  seriesCanceled: statusLabels.canceled,
  seriesFailed: stateLabels.failed,
  seriesSucceeded: statusLabels.done,
  sortBy: (column) => `Ordenar por ${column}`,
  status: {
    failed: stateLabels.failed,
    idle: stateLabels.idle,
    paused: stateLabels.paused,
    running: stateLabels.running,
  },
  successRateOf: (agent) => `Taxa de sucesso de ${agent}`,
  title: 'Análises dos agentes',
  trend: { down: 'Queda de', flat: 'Sem variação', up: 'Alta de' },
}

export const agentDashboard1PtBr = { labels }
