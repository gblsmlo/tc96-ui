import { useLocaleTag } from '@tc96/primitives/lib/locale'
import { Avatar, AvatarFallback, AvatarImage } from '@tc96/primitives/avatar'
import { Badge } from '@tc96/primitives/badge'
import { StatusBadge } from '@tc96/patterns/status-badge/components/status-badge'
import { Button } from '@tc96/primitives/button'
import { getInitials } from '@tc96/core/helpers/initials'
import { ChartLegend } from '@tc96/patterns/charts/chart-legend'
import {
  ComboChart,
  type ComboChartSeries,
} from '@tc96/patterns/charts/combo-chart'
import { CollectionPagination } from '@tc96/patterns/collection-pagination/components/collection-pagination'
import { StateSurface } from '@tc96/patterns/state-surface/composition/state-surface/state-surface'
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
import { DashboardSearch } from '../../shared/dashboard-search'
import { createDashboardFormatter } from '../../shared/format'
import { TeamDashboard1Skeleton } from './team-dashboard-1-skeleton'
import { defaultTeamDashboard1Labels } from './labels'
import type { TeamDashboard1ForecastPoint, TeamDashboard1Props } from './types'

const supplyColor = 'var(--chart-1)'
const forecastColor = 'var(--chart-2)'

/**
 * Crew coverage dashboard: a header with period select and export, KPI cards,
 * a supply forecast chart, a crew table with coverage progress and a queue
 * table with actions. Composes Avatar, Progress and StateSurface; it never
 * fetches data.
 */
export function TeamDashboard1({
  className,
  crew,
  currency,
  error = false,
  forecast,
  kpis = [],
  labels: labelsProp,
  locale: localeProp,
  onAction,
  onExport,
  onPageChange,
  onPeriodChange,
  onRetry,
  onSearchChange,
  pagination,
  pending = false,
  period,
  periodOptions,
  queue,
  search = '',
}: Readonly<TeamDashboard1Props>) {
  const locale = useLocaleTag(localeProp)
  const labels = { ...defaultTeamDashboard1Labels, ...labelsProp }

  if (pending) {
    return (
      <TeamDashboard1Skeleton
        className={className}
        label={labels.loading}
        title={labels.title}
      />
    )
  }

  const formatter = createDashboardFormatter({ currency, locale })
  const forecastSeries: ComboChartSeries<TeamDashboard1ForecastPoint>[] = [
    {
      color: supplyColor,
      id: 'supply',
      label: labels.supplySeries,
      mark: 'area',
      value: (point) => point.supply,
    },
    {
      color: forecastColor,
      dashed: true,
      id: 'forecast',
      label: labels.forecastSeries,
      mark: 'line',
      value: (point) => point.forecast,
    },
  ]
  const isEmpty =
    kpis.length === 0 &&
    crew.length === 0 &&
    queue.length === 0 &&
    forecast.length === 0

  return (
    <section
      aria-label={labels.title}
      className={cn('grid gap-4', className)}
      data-block="team-dashboard-1"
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
          {kpis.length > 0 ? (
            <ul
              aria-label={labels.indicators}
              className="m-0 grid list-none gap-4 p-0 sm:grid-cols-2 xl:grid-cols-4"
            >
              {kpis.map((kpi) => (
                <li className="min-w-0" key={kpi.id}>
                  <DashboardKpiCard
                    formatter={formatter}
                    kpi={kpi}
                    trendLabels={labels.trend}
                  />
                </li>
              ))}
            </ul>
          ) : null}
          <div className="grid items-start gap-4 xl:grid-cols-[2fr_1fr]">
            <DashboardPanel title={labels.forecastTitle}>
              <ComboChart
                ariaDescription={labels.forecastSummary(
                  forecast.map((point) => ({
                    forecast: formatter.value(point.forecast),
                    label: point.label,
                    supply: formatter.value(point.supply),
                  })),
                )}
                ariaLabel={labels.forecastLabel}
                data={forecast}
                formatValue={(value) => formatter.value(value)}
                height={220}
                series={forecastSeries}
                x={(point) => point.label}
              />
              <ChartLegend
                className="justify-center"
                items={[
                  {
                    color: supplyColor,
                    id: 'supply',
                    label: labels.supplySeries,
                  },
                  {
                    color: forecastColor,
                    id: 'forecast',
                    label: labels.forecastSeries,
                    marker: 'line',
                  },
                ]}
              />
            </DashboardPanel>
            <DashboardPanel title={labels.queueTitle}>
              {queue.length === 0 ? (
                <p className="text-muted-foreground text-sm">
                  {labels.noQueue}
                </p>
              ) : (
                <ul
                  aria-label={labels.queueTitle}
                  className="m-0 grid list-none gap-3 p-0"
                >
                  {queue.map((item) => (
                    <li
                      className="flex items-start justify-between gap-3"
                      data-queue-item={item.id}
                      key={item.id}
                    >
                      <div className="grid min-w-0 gap-1">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="font-medium text-sm">
                            {item.title}
                          </span>
                          {item.priority ? (
                            <Badge variant="outline">{item.priority}</Badge>
                          ) : null}
                        </div>
                        <span className="text-muted-foreground text-xs">
                          {item.description}
                        </span>
                      </div>
                      {onAction ? (
                        <Button
                          aria-label={labels.actionFor(
                            item.actionLabel ?? labels.action,
                            item.title,
                          )}
                          onClick={() => onAction(item.id)}
                          size="sm"
                          variant="outline"
                        >
                          {item.actionLabel ?? labels.action}
                        </Button>
                      ) : null}
                    </li>
                  ))}
                </ul>
              )}
            </DashboardPanel>
          </div>
          <DashboardPanel
            action={
              onSearchChange ? (
                <DashboardSearch
                  label={labels.search}
                  onValueChange={onSearchChange}
                  value={search}
                />
              ) : undefined
            }
            title={labels.crewTitle}
          >
            <Table aria-label={labels.crewTitle}>
              <TableHeader>
                <TableRow>
                  <TableHead>{labels.columnMember}</TableHead>
                  <TableHead>{labels.columnShift}</TableHead>
                  <TableHead className="w-48">
                    {labels.columnCoverage}
                  </TableHead>
                  <TableHead>{labels.columnStatus}</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {crew.length === 0 ? (
                  <TableRow>
                    <TableCell className="text-center" colSpan={4}>
                      <span className="text-muted-foreground">
                        {labels.noCrew}
                      </span>
                    </TableCell>
                  </TableRow>
                ) : (
                  crew.map((member) => (
                    <TableRow data-member={member.id} key={member.id}>
                      <TableCell>
                        <div className="flex items-center gap-2.5">
                          <Avatar>
                            {member.avatarSrc ? (
                              <AvatarImage alt="" src={member.avatarSrc} />
                            ) : null}
                            <AvatarFallback>
                              {getInitials(member.name)}
                            </AvatarFallback>
                          </Avatar>
                          <div className="grid gap-1">
                            <span className="font-medium">{member.name}</span>
                            <span className="text-muted-foreground text-xs">
                              {member.role}
                            </span>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>{member.shift}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Progress
                            aria-label={labels.coverageOf(member.name)}
                            max={1}
                            min={0}
                            value={member.coverage}
                          />
                          <span className="w-12 text-right text-xs tabular-nums">
                            {formatter.value(member.coverage, 'percent')}
                          </span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <StatusBadge status={member.status.tone}>
                          {member.status.label}
                        </StatusBadge>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
            {pagination && onPageChange ? (
              <CollectionPagination
                onPageChange={onPageChange}
                page={pagination.page}
                pageCount={pagination.pageCount}
                texts={labels}
              />
            ) : null}
          </DashboardPanel>
        </>
      )}
    </section>
  )
}
