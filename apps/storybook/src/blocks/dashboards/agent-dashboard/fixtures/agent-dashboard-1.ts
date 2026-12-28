import type {
  AgentDashboard1Agent,
  AgentDashboard1Day,
  AgentDashboard1Kpis,
  AgentDashboard1ModelCost,
  AgentDashboard1RowAction,
  AgentDashboard1Sort,
} from '@tc96/blocks/dashboards/agent-dashboard/agent-dashboard-1'

export const agentPeriodOptions = [
  { label: 'Últimos 7 dias', value: '7d' },
  { label: 'Últimos 30 dias', value: '30d' },
  { label: 'Últimos 90 dias', value: '90d' },
]

export const days: AgentDashboard1Day[] = [
  { canceled: 1, date: '2026-11-28', failed: 2, succeeded: 51 },
  { canceled: 1, date: '2026-11-29', failed: 2, succeeded: 57 },
  { canceled: 3, date: '2026-11-30', failed: 4, succeeded: 120 },
  { canceled: 2, date: '2026-12-01', failed: 3, succeeded: 149 },
  { canceled: 3, date: '2026-12-02', failed: 5, succeeded: 144 },
  { canceled: 2, date: '2026-12-03', failed: 6, succeeded: 125 },
  { canceled: 3, date: '2026-12-04', failed: 3, succeeded: 159 },
  { canceled: 1, date: '2026-12-05', failed: 2, succeeded: 52 },
  { canceled: 0, date: '2026-12-06', failed: 2, succeeded: 52 },
  { canceled: 4, date: '2026-12-07', failed: 6, succeeded: 164 },
  { canceled: 2, date: '2026-12-08', failed: 3, succeeded: 131 },
  { canceled: 3, date: '2026-12-09', failed: 4, succeeded: 152 },
  { canceled: 2, date: '2026-12-10', failed: 8, succeeded: 161 },
  { canceled: 3, date: '2026-12-11', failed: 4, succeeded: 132 },
  { canceled: 1, date: '2026-12-12', failed: 1, succeeded: 63 },
  { canceled: 1, date: '2026-12-13', failed: 2, succeeded: 58 },
  { canceled: 2, date: '2026-12-14', failed: 6, succeeded: 139 },
  { canceled: 4, date: '2026-12-15', failed: 24, succeeded: 176 },
  { canceled: 2, date: '2026-12-16', failed: 13, succeeded: 146 },
  { canceled: 3, date: '2026-12-17', failed: 6, succeeded: 152 },
  { canceled: 3, date: '2026-12-18', failed: 7, succeeded: 178 },
  { canceled: 1, date: '2026-12-19', failed: 1, succeeded: 54 },
  { canceled: 2, date: '2026-12-20', failed: 2, succeeded: 64 },
  { canceled: 1, date: '2026-12-21', failed: 8, succeeded: 173 },
  { canceled: 4, date: '2026-12-22', failed: 5, succeeded: 143 },
  { canceled: 2, date: '2026-12-23', failed: 3, succeeded: 183 },
  { canceled: 4, date: '2026-12-24', failed: 6, succeeded: 164 },
  { canceled: 1, date: '2026-12-25', failed: 7, succeeded: 153 },
  { canceled: 2, date: '2026-12-26', failed: 2, succeeded: 73 },
  { canceled: 1, date: '2026-12-27', failed: 1, succeeded: 59 },
]

/** In the order of `agentDashboard1InitialSort`. */
export const agents: AgentDashboard1Agent[] = [
  {
    costCents: 21840,
    id: 'support-triage',
    name: 'Triagem de Suporte',
    p95DurationMs: 48200,
    runs: 1284,
    status: 'running',
    successRate: 0.97,
  },
  {
    costCents: 48615,
    id: 'code-reviewer',
    name: 'Revisor de Código',
    p95DurationMs: 214000,
    runs: 862,
    status: 'running',
    successRate: 0.952,
  },
  {
    costCents: 19230,
    id: 'sales-researcher',
    name: 'Pesquisador de Leads',
    p95DurationMs: 156500,
    runs: 604,
    status: 'idle',
    successRate: 0.942,
  },
  {
    costCents: 31790,
    id: 'data-analyst',
    name: 'Analista de Dados',
    p95DurationMs: 342000,
    runs: 427,
    status: 'running',
    successRate: 0.911,
  },
  {
    costCents: 6475,
    id: 'release-notes',
    name: 'Notas de Versão',
    p95DurationMs: 72900,
    runs: 318,
    status: 'idle',
    successRate: 0.981,
  },
  {
    costCents: 14325,
    id: 'contract-reader',
    name: 'Leitor de Contratos',
    p95DurationMs: 268400,
    runs: 196,
    status: 'paused',
    successRate: 0.923,
  },
  {
    costCents: 9860,
    id: 'incident-responder',
    name: 'Resposta a Incidentes',
    p95DurationMs: 512000,
    runs: 148,
    status: 'failed',
    successRate: 0.736,
  },
  {
    costCents: 0,
    id: 'onboarding-guide',
    name: 'Guia de Integração',
    p95DurationMs: null,
    runs: 0,
    status: 'idle',
    successRate: null,
  },
]

export const agentDashboard1InitialSort: AgentDashboard1Sort = {
  direction: 'desc',
  key: 'runs',
}

export const models: AgentDashboard1ModelCost[] = [
  { costCents: 68420, id: 'claude-opus', label: 'Claude Opus' },
  { costCents: 47310, id: 'claude-sonnet', label: 'Claude Sonnet' },
  { costCents: 23540, id: 'gpt', label: 'GPT' },
  { costCents: 12865, id: 'claude-haiku', label: 'Claude Haiku' },
]

const totalOf = (values: number[]) =>
  values.reduce((sum, value) => sum + value, 0)
const runsPerDay = days.map((day) => day.succeeded + day.failed + day.canceled)
const runs = totalOf(runsPerDay)

export const agentDashboard1Kpis: AgentDashboard1Kpis = {
  averageDuration: {
    delta: -0.084,
    sparkline: [118, 121, 114, 116, 109, 112, 104],
    value: 107_000,
  },
  cost: {
    delta: 0.062,
    sparkline: [312, 298, 334, 341, 355, 349, 368],
    value: totalOf(models.map((model) => model.costCents)),
  },
  runs: {
    delta: 0.127,
    sparkline: [812, 846, 835, 902, 941, 928, 987],
    value: runs,
  },
  successRate: {
    delta: -0.011,
    sparkline: [0.957, 0.955, 0.951, 0.922, 0.938, 0.949, 0.953],
    value: totalOf(days.map((day) => day.succeeded)) / runs,
  },
}

export const agentActions: AgentDashboard1RowAction[] = [
  { id: 'open', label: 'Abrir agente' },
  { id: 'runs', label: 'Ver execuções' },
]
