import type { TrendIndicatorLabels } from '@tc96/patterns/widgets/shared/trend-indicator'
import type {
  DashboardFormatProps,
  DashboardHeaderLabels,
  DashboardHeaderProps,
  DashboardRowAction,
} from '../../shared/types'

export type AgentDashboard1AgentStatus =
  'failed' | 'idle' | 'paused' | 'running'

export interface AgentDashboard1Kpi {
  /** Change against the previous period, as a ratio: `0.12` is 12% more. */
  delta?: number
  /** Values of the period drawn as a line beside the number. */
  sparkline?: number[]
  value: number
}

export interface AgentDashboard1Kpis {
  /** Average duration of a run, in milliseconds. */
  averageDuration: AgentDashboard1Kpi
  /** Cost of the runs, in integer cents. */
  cost: AgentDashboard1Kpi
  /** Number of runs. */
  runs: AgentDashboard1Kpi
  /** Share of the runs that succeeded, from 0 to 1. */
  successRate: AgentDashboard1Kpi
}

export interface AgentDashboard1Day {
  canceled: number
  /** Day of the runs, as `YYYY-MM-DD`. */
  date: string
  failed: number
  succeeded: number
}

export interface AgentDashboard1ModelCost {
  costCents: number
  id: string
  label: string
}

export interface AgentDashboard1Agent {
  avatarSrc?: string
  costCents: number
  id: string
  name: string
  /** 95th percentile of the run duration; `null` when there was no run. */
  p95DurationMs: number | null
  runs: number
  status: AgentDashboard1AgentStatus
  /** Share of the runs that succeeded, from 0 to 1; `null` when there was no run. */
  successRate: number | null
}

export type AgentDashboard1RowAction = DashboardRowAction

export type AgentDashboard1SortKey =
  'cost' | 'name' | 'p95Duration' | 'runs' | 'successRate'

export type AgentDashboard1SortDirection = 'asc' | 'desc'

export interface AgentDashboard1Sort {
  direction: AgentDashboard1SortDirection
  key: AgentDashboard1SortKey
}

export interface AgentDashboard1SummaryItem {
  label: string
  total: string
}

/**
 * User-visible and screen-reader strings of AgentDashboard1; pass a partial object
 * to override the English defaults.
 */
export interface AgentDashboard1Labels extends DashboardHeaderLabels {
  agentsTitle: string
  columnActions: string
  columnAgent: string
  columnCost: string
  columnP95Duration: string
  columnRuns: string
  columnStatus: string
  columnSuccessRate: string
  emptyDescription: string
  emptyTitle: string
  errorDescription: string
  errorTitle: string
  indicators: string
  kpiAverageDuration: string
  kpiCost: string
  kpiRuns: string
  kpiSuccessRate: string
  loading: string
  modelsLabel: string
  modelsSummary: (items: AgentDashboard1SummaryItem[]) => string
  modelsTitle: string
  noAgents: string
  /** Shown in place of a rate or a duration of an agent with no run. */
  noData: string
  retry: string
  rowActionsFor: (agent: string) => string
  runsLabel: string
  runsSummary: (items: AgentDashboard1SummaryItem[]) => string
  runsTitle: string
  seriesCanceled: string
  seriesFailed: string
  seriesSucceeded: string
  sortBy: (column: string) => string
  /** Names of the statuses of an agent. */
  status: Record<AgentDashboard1AgentStatus, string>
  successRateOf: (agent: string) => string
  /** Words screen readers hear before the change of an indicator. */
  trend: TrendIndicatorLabels
}

export interface AgentDashboard1Props
  extends DashboardFormatProps, DashboardHeaderProps {
  /** Rows of the agents table, already in the order of `sort`. */
  agents: AgentDashboard1Agent[]
  /** Extra classes merged onto the root element. */
  className?: string
  /** Runs of each day of the period, oldest first. */
  days: AgentDashboard1Day[]
  /** Replaces the content with the error state and its retry action. */
  error?: boolean
  /** Numbers of the period; the row of cards renders only when provided. */
  kpis?: AgentDashboard1Kpis
  /**
   * Partial override of the default user-visible and screen-reader strings;
   * omitted keys keep the defaults.
   */
  labels?: Partial<AgentDashboard1Labels>
  /** Cost of the period by language model. */
  models: AgentDashboard1ModelCost[]
  /** Called when the retry button of the error state is pressed. */
  onRetry?: () => void
  /**
   * Called with the chosen action id and the id of the agent it was chosen on.
   */
  onRowAction?: (actionId: string, agentId: string) => void
  /** Called with the new sort when a sortable column header is pressed. */
  onSortChange: (sort: AgentDashboard1Sort) => void
  /** Replaces the content with the loading placeholder. */
  pending?: boolean
  /**
   * Actions offered in each row menu, such as opening the agent; the menu
   * renders only together with `onRowAction`.
   */
  rowActions?: AgentDashboard1RowAction[]
  /** Current sort key and direction of the agents table. */
  sort: AgentDashboard1Sort
}
