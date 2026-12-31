import { useLocaleTag } from '@tc96/primitives/lib/locale'
import { StatusBadge } from '@tc96/patterns/status-badge/components/status-badge'
import { BarChart } from '@tc96/patterns/charts/bar-chart'
import { ChartLegend } from '@tc96/patterns/charts/chart-legend'
import { DonutChart } from '@tc96/patterns/charts/donut-chart'
import { chartColor } from '@tc96/patterns/charts/lib/chart-theme'
import { CollectionPagination } from '@tc96/patterns/collection-pagination/components/collection-pagination'
import { StateSurface } from '@tc96/patterns/state-surface/composition/state-surface/state-surface'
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
import { DashboardFilter } from '../../shared/dashboard-filter'
import { DashboardHeader } from '../../shared/dashboard-header'
import { DashboardKpiCard } from '../../shared/dashboard-kpi-card'
import { DashboardPanel } from '../../shared/dashboard-panel'
import { DashboardRowActions } from '../../shared/dashboard-row-actions'
import { DashboardSearch } from '../../shared/dashboard-search'
import { createDashboardFormatter } from '../../shared/format'
import { FulfillmentDashboard1Skeleton } from './fulfillment-dashboard-1-skeleton'
import { defaultFulfillmentDashboard1Labels } from './labels'
import type {
  FulfillmentDashboard1CapacityPoint,
  FulfillmentDashboard1Props,
  FulfillmentDashboard1ReasonSlice,
} from './types'

const pointLabel = (point: FulfillmentDashboard1CapacityPoint) => point.label
const sliceKey = (slice: FulfillmentDashboard1ReasonSlice) => slice.id
const sliceLabel = (slice: FulfillmentDashboard1ReasonSlice) => slice.label
const sliceValue = (slice: FulfillmentDashboard1ReasonSlice) => slice.value

/**
 * Fulfillment exceptions dashboard: a header with period select and export,
 * KPI cards, a capacity bar chart, a reasons donut chart and a searchable,
 * filterable, paginated exceptions table with row actions. Composes
 * StateSurface for the empty state and handles pending and error states; it
 * never fetches data.
 */
export function FulfillmentDashboard1({
  capacity,
  className,
  currency,
  error = false,
  exceptions,
  filter,
  filterOptions,
  kpis,
  labels: labelsProp,
  locale: localeProp,
  onExport,
  onFilterChange,
  onPageChange,
  onPeriodChange,
  onRetry,
  onRowAction,
  onSearchChange,
  pagination,
  pending = false,
  period,
  periodOptions,
  reasons = [],
  rowActions,
  search = '',
}: Readonly<FulfillmentDashboard1Props>) {
  const locale = useLocaleTag(localeProp)
  const labels = { ...defaultFulfillmentDashboard1Labels, ...labelsProp }

  if (pending) {
    return (
      <FulfillmentDashboard1Skeleton
        className={className}
        label={labels.loading}
        title={labels.title}
      />
    )
  }

  const formatter = createDashboardFormatter({ currency, locale })
  const formatNumber = (value: number) => formatter.value(value)
  const capacitySeries = [
    {
      id: 'used',
      label: labels.capacityUsed,
      value: (point: FulfillmentDashboard1CapacityPoint) => point.used,
    },
    {
      id: 'capacity',
      label: labels.capacityTotal,
      value: (point: FulfillmentDashboard1CapacityPoint) => point.capacity,
    },
  ]
  const isEmpty =
    kpis.length === 0 &&
    capacity.length === 0 &&
    reasons.length === 0 &&
    exceptions.length === 0
  const hasRowActions = Boolean(onRowAction && rowActions?.length)
  const columnCount = hasRowActions ? 6 : 5

  return (
    <section
      aria-label={labels.title}
      className={cn('grid gap-4', className)}
      data-block="fulfillment-dashboard-1"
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
          <div
            className={cn(
              'grid items-start gap-4',
              reasons.length > 0 && 'xl:grid-cols-[2fr_1fr]',
            )}
          >
            <DashboardPanel title={labels.capacityTitle}>
              <BarChart
                ariaDescription={labels.capacitySummary(
                  capacity.map((point) => ({
                    capacity: formatter.value(point.capacity),
                    label: point.label,
                    used: formatter.value(point.used),
                  })),
                )}
                ariaLabel={labels.capacityLabel}
                data={capacity}
                formatValue={formatNumber}
                height={220}
                series={capacitySeries}
                x={pointLabel}
              />
              <ChartLegend
                className="justify-center"
                items={capacitySeries.map(({ id, label }, index) => ({
                  color: chartColor(index),
                  id,
                  label,
                }))}
              />
            </DashboardPanel>
            {reasons.length > 0 ? (
              <DashboardPanel title={labels.reasonsTitle}>
                <DonutChart
                  ariaDescription={labels.reasonsSummary(
                    reasons.map((slice) => ({
                      label: slice.label,
                      value: formatter.value(slice.value),
                    })),
                  )}
                  ariaLabel={labels.reasonsLabel}
                  data={reasons}
                  formatValue={formatNumber}
                  getKey={sliceKey}
                  label={sliceLabel}
                  value={sliceValue}
                />
                <ChartLegend
                  className="justify-center"
                  items={reasons.map(({ id, label }, index) => ({
                    color: chartColor(index),
                    id,
                    label,
                  }))}
                />
              </DashboardPanel>
            ) : null}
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
            title={labels.exceptionsTitle}
          >
            <DashboardFilter
              label={labels.filter}
              onValueChange={onFilterChange}
              options={filterOptions}
              value={filter}
            />
            <Table aria-label={labels.exceptionsTitle}>
              <TableHeader>
                <TableRow>
                  <TableHead>{labels.columnOrder}</TableHead>
                  <TableHead>{labels.columnHub}</TableHead>
                  <TableHead>{labels.columnReason}</TableHead>
                  <TableHead className="text-right">
                    {labels.columnDelay}
                  </TableHead>
                  <TableHead>{labels.columnStatus}</TableHead>
                  {hasRowActions ? (
                    <TableHead className="w-10">
                      <span className="sr-only">{labels.columnActions}</span>
                    </TableHead>
                  ) : null}
                </TableRow>
              </TableHeader>
              <TableBody>
                {exceptions.length === 0 ? (
                  <TableRow>
                    <TableCell className="text-center" colSpan={columnCount}>
                      <span className="text-muted-foreground">
                        {labels.noExceptions}
                      </span>
                    </TableCell>
                  </TableRow>
                ) : (
                  exceptions.map((exception) => (
                    <TableRow data-exception={exception.id} key={exception.id}>
                      <TableCell className="font-medium">
                        {exception.order}
                      </TableCell>
                      <TableCell>{exception.hub}</TableCell>
                      <TableCell>{exception.reason}</TableCell>
                      <TableCell className="text-right tabular-nums">
                        {labels.delay(formatter.value(exception.delayHours))}
                      </TableCell>
                      <TableCell>
                        <StatusBadge status={exception.status.tone}>
                          {exception.status.label}
                        </StatusBadge>
                      </TableCell>
                      {hasRowActions && rowActions && onRowAction ? (
                        <TableCell className="text-right">
                          <DashboardRowActions
                            actions={rowActions}
                            label={labels.rowActionsFor(exception.order)}
                            onAction={(actionId) =>
                              onRowAction(actionId, exception.id)
                            }
                          />
                        </TableCell>
                      ) : null}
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
