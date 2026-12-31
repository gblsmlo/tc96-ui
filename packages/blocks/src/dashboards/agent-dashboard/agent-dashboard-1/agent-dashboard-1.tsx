import { useLocaleTag } from '@tc96/primitives/lib/locale'
import { ArrowDownIcon, ArrowUpIcon } from '@phosphor-icons/react'
import { getInitials } from '@tc96/core/helpers/initials'
import { BarChart } from '@tc96/patterns/charts/bar-chart'
import { ChartLegend } from '@tc96/patterns/charts/chart-legend'
import { DonutChart } from '@tc96/patterns/charts/donut-chart'
import { chartColor } from '@tc96/patterns/charts/lib/chart-theme'
import { StateSurface } from '@tc96/patterns/state-surface/composition/state-surface/state-surface'
import {
  StatusBadge,
  type StatusBadgeProps,
} from '@tc96/patterns/status-badge/components/status-badge'
import { Avatar, AvatarFallback, AvatarImage } from '@tc96/primitives/avatar'
import { Button } from '@tc96/primitives/button'
import { statusColor } from '@tc96/primitives/lib/vocabulary'
import { Progress } from '@tc96/primitives/progress'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@tc96/primitives/table'
import { cn } from '@tc96/utils'
import { DashboardError } from '../../shared/dashboard-error'
import { DashboardHeader } from '../../shared/dashboard-header'
import { DashboardKpiCard } from '../../shared/dashboard-kpi-card'
import { DashboardPanel } from '../../shared/dashboard-panel'
import { DashboardRowActions } from '../../shared/dashboard-row-actions'
import { createDashboardFormatter } from '../../shared/format'
import { createDateFormatter } from '../../shared/format-date'
import { createMoneyFormatter } from '../../shared/format-money'
import type { DashboardKpi } from '../../shared/types'
import { AgentDashboard1DurationCard } from './agent-dashboard-1-duration-card'
import { AgentDashboard1Skeleton } from './agent-dashboard-1-skeleton'
import { createDurationFormatter } from './format-duration'
import { defaultAgentDashboard1Labels } from './labels'
import type {
  AgentDashboard1AgentStatus,
  AgentDashboard1Day,
  AgentDashboard1ModelCost,
  AgentDashboard1Props,
  AgentDashboard1SortKey,
} from './types'

const statusTypes: Record<
  AgentDashboard1AgentStatus,
  StatusBadgeProps['status']
> = {
  failed: 'error',
  idle: 'plan',
  paused: 'warning',
  running: 'run',
}

const modelKey = (model: AgentDashboard1ModelCost) => model.id
const modelLabel = (model: AgentDashboard1ModelCost) => model.label
const modelCost = (model: AgentDashboard1ModelCost) => model.costCents

/**
 * Analytics of every agent of a workspace: a header with period select and
 * export, KPI cards, the runs of each day stacked by status, the cost per model
 * and a sortable agents table with row actions. It never fetches or sorts data.
 */
export function AgentDashboard1({
  agents,
  className,
  currency,
  days,
  error = false,
  kpis,
  labels: labelsProp,
  locale: localeProp,
  models,
  onExport,
  onPeriodChange,
  onRetry,
  onRowAction,
  onSortChange,
  pending = false,
  period,
  periodOptions,
  rowActions,
  sort,
}: Readonly<AgentDashboard1Props>) {
  const locale = useLocaleTag(localeProp)
  const labels = { ...defaultAgentDashboard1Labels, ...labelsProp }

  if (pending) {
    return (
      <AgentDashboard1Skeleton
        className={className}
        label={labels.loading}
        title={labels.title}
      />
    )
  }

  const formatter = createDashboardFormatter({ currency, locale })
  const money = createMoneyFormatter({ currency, locale })
  const dates = createDateFormatter({ locale })
  const formatDuration = createDurationFormatter(locale)
  const isEmpty =
    days.length === 0 && models.length === 0 && agents.length === 0
  const hasRowActions = Boolean(onRowAction && rowActions?.length)
  const columnCount = hasRowActions ? 7 : 6
  const leadingKpis: DashboardKpi[] = kpis
    ? [
        { ...kpis.runs, id: 'runs', label: labels.kpiRuns },
        {
          ...kpis.successRate,
          format: 'percent',
          id: 'success-rate',
          label: labels.kpiSuccessRate,
        },
      ]
    : []
  const runSeries = [
    {
      color: statusColor('done'),
      id: 'succeeded',
      label: labels.seriesSucceeded,
      value: (day: AgentDashboard1Day) => day.succeeded,
    },
    {
      color: statusColor('blocked'),
      id: 'failed',
      label: labels.seriesFailed,
      value: (day: AgentDashboard1Day) => day.failed,
    },
    {
      color: statusColor('canceled'),
      id: 'canceled',
      label: labels.seriesCanceled,
      value: (day: AgentDashboard1Day) => day.canceled,
    },
  ]
  const sortHead = (
    key: AgentDashboard1SortKey,
    label: string,
    right = false,
  ) => {
    const isActive = sort.key === key
    const isAscending = sort.direction === 'asc'
    const Icon = isAscending ? ArrowUpIcon : ArrowDownIcon

    return (
      <TableHead
        aria-sort={
          isActive ? (isAscending ? 'ascending' : 'descending') : 'none'
        }
        className={right ? 'text-right' : undefined}
      >
        <Button
          aria-label={labels.sortBy(label)}
          className={right ? '-me-2.5' : '-ms-2.5'}
          onClick={() =>
            onSortChange({
              direction: isActive && isAscending ? 'desc' : 'asc',
              key,
            })
          }
          size="sm"
          variant="ghost"
        >
          {label}
          {isActive ? <Icon aria-hidden="true" /> : null}
        </Button>
      </TableHead>
    )
  }

  return (
    <section
      aria-label={labels.title}
      className={cn('grid gap-4', className)}
      data-block="agent-dashboard-1"
    >
      <DashboardHeader
        labels={labels}
        onExport={onExport}
        onPeriodChange={onPeriodChange}
        period={period}
        periodOptions={periodOptions}
        showExport={!error && !isEmpty}
      />
      {error ? (
        <DashboardError
          description={labels.errorDescription}
          onRetry={onRetry}
          retry={labels.retry}
          title={labels.errorTitle}
        />
      ) : isEmpty ? (
        <StateSurface
          description={labels.emptyDescription}
          kind="empty"
          title={labels.emptyTitle}
        />
      ) : (
        <>
          {kpis ? (
            <ul
              aria-label={labels.indicators}
              className="m-0 grid list-none gap-4 p-0 sm:grid-cols-2 xl:grid-cols-4"
            >
              {leadingKpis.map((kpi) => (
                <li className="min-w-0" key={kpi.id}>
                  <DashboardKpiCard
                    formatter={formatter}
                    kpi={kpi}
                    trendLabels={labels.trend}
                  />
                </li>
              ))}
              <li className="min-w-0">
                <AgentDashboard1DurationCard
                  formatDuration={formatDuration}
                  formatter={formatter}
                  kpi={kpis.averageDuration}
                  label={labels.kpiAverageDuration}
                  trendLabels={labels.trend}
                />
              </li>
              <li className="min-w-0">
                <DashboardKpiCard
                  formatter={formatter}
                  kpi={{
                    ...kpis.cost,
                    format: 'currency',
                    id: 'cost',
                    label: labels.kpiCost,
                    lowerIsBetter: true,
                    value: kpis.cost.value / 100,
                  }}
                  trendLabels={labels.trend}
                />
              </li>
            </ul>
          ) : null}
          <div className="grid items-start gap-4 xl:grid-cols-[2fr_1fr]">
            <DashboardPanel title={labels.runsTitle}>
              <BarChart
                ariaDescription={labels.runsSummary(
                  runSeries.map((series) => ({
                    label: series.label,
                    total: money.count(
                      days.reduce((sum, day) => sum + series.value(day), 0),
                    ),
                  })),
                )}
                ariaLabel={labels.runsLabel}
                data={days}
                formatValue={money.count}
                height={220}
                series={runSeries}
                stacked
                x={(day) => dates.dayMonth(day.date)}
              />
              <ChartLegend
                className="justify-center"
                items={runSeries.map(({ color, id, label }) => ({
                  color,
                  id,
                  label,
                }))}
              />
            </DashboardPanel>
            <DashboardPanel title={labels.modelsTitle}>
              <DonutChart
                ariaDescription={labels.modelsSummary(
                  models.map((model) => ({
                    label: model.label,
                    total: money.cents(model.costCents),
                  })),
                )}
                ariaLabel={labels.modelsLabel}
                data={models}
                formatValue={money.cents}
                getKey={modelKey}
                label={modelLabel}
                value={modelCost}
              />
              <ChartLegend
                className="justify-center"
                items={models.map((model, index) => ({
                  color: chartColor(index),
                  id: model.id,
                  label: model.label,
                  value: money.cents(model.costCents),
                }))}
              />
            </DashboardPanel>
          </div>
          <DashboardPanel title={labels.agentsTitle}>
            <Table aria-label={labels.agentsTitle}>
              <TableHeader>
                <TableRow>
                  {sortHead('name', labels.columnAgent)}
                  <TableHead>{labels.columnStatus}</TableHead>
                  {sortHead('runs', labels.columnRuns, true)}
                  {sortHead('successRate', labels.columnSuccessRate)}
                  {sortHead('p95Duration', labels.columnP95Duration, true)}
                  {sortHead('cost', labels.columnCost, true)}
                  {hasRowActions ? (
                    <TableHead className="w-10">
                      <span className="sr-only">{labels.columnActions}</span>
                    </TableHead>
                  ) : null}
                </TableRow>
              </TableHeader>
              <TableBody>
                {agents.length === 0 ? (
                  <TableRow>
                    <TableCell className="text-center" colSpan={columnCount}>
                      <span className="text-muted-foreground">
                        {labels.noAgents}
                      </span>
                    </TableCell>
                  </TableRow>
                ) : (
                  agents.map((agent) => (
                    <TableRow data-agent={agent.id} key={agent.id}>
                      <TableCell>
                        <div className="flex items-center gap-2.5">
                          <Avatar>
                            {agent.avatarSrc ? (
                              <AvatarImage alt="" src={agent.avatarSrc} />
                            ) : null}
                            <AvatarFallback>
                              {getInitials(agent.name)}
                            </AvatarFallback>
                          </Avatar>
                          <span className="font-medium">{agent.name}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <StatusBadge status={statusTypes[agent.status]}>
                          {labels.status[agent.status]}
                        </StatusBadge>
                      </TableCell>
                      <TableCell className="text-right tabular-nums">
                        {money.count(agent.runs)}
                      </TableCell>
                      <TableCell>
                        {agent.successRate === null ? (
                          <span className="text-muted-foreground">
                            {labels.noData}
                          </span>
                        ) : (
                          <div className="flex min-w-36 items-center gap-2">
                            <Progress
                              aria-label={labels.successRateOf(agent.name)}
                              max={1}
                              min={0}
                              value={agent.successRate}
                            />
                            <span className="w-12 text-right text-xs tabular-nums">
                              {money.percent(agent.successRate)}
                            </span>
                          </div>
                        )}
                      </TableCell>
                      <TableCell className="text-right tabular-nums">
                        {agent.p95DurationMs === null ? (
                          <span className="text-muted-foreground">
                            {labels.noData}
                          </span>
                        ) : (
                          formatDuration(agent.p95DurationMs)
                        )}
                      </TableCell>
                      <TableCell className="text-right tabular-nums">
                        {money.cents(agent.costCents)}
                      </TableCell>
                      {hasRowActions && rowActions && onRowAction ? (
                        <TableCell className="text-right">
                          <DashboardRowActions
                            actions={rowActions}
                            label={labels.rowActionsFor(agent.name)}
                            onAction={(actionId) =>
                              onRowAction(actionId, agent.id)
                            }
                          />
                        </TableCell>
                      ) : null}
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </DashboardPanel>
        </>
      )}
    </section>
  )
}
