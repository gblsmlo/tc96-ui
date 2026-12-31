import { useLocaleTag } from '@tc96/primitives/lib/locale'
import { ArrowDownIcon, ArrowUpIcon } from '@phosphor-icons/react'
import { StatusBadge } from '@tc96/patterns/status-badge/components/status-badge'
import { Button } from '@tc96/primitives/button'
import { CategoryBarChart } from '@tc96/patterns/charts/category-bar-chart'
import { ChartLegend } from '@tc96/patterns/charts/chart-legend'
import {
  ComboChart,
  type ComboChartSeries,
} from '@tc96/patterns/charts/combo-chart'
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
import { DashboardHeader } from '../../shared/dashboard-header'
import { DashboardKpiCard } from '../../shared/dashboard-kpi-card'
import { DashboardPanel } from '../../shared/dashboard-panel'
import { DashboardRowActions } from '../../shared/dashboard-row-actions'
import { DashboardSearch } from '../../shared/dashboard-search'
import { createDashboardFormatter } from '../../shared/format'
import { RevenueDashboard1Skeleton } from './revenue-dashboard-1-skeleton'
import { defaultRevenueDashboard1Labels } from './labels'
import type { RevenueDashboard1Props, RevenueDashboard1SortKey } from './types'

const planColor = 'var(--muted-foreground)'

/**
 * Retail revenue dashboard: a header with period select and export, KPI cards,
 * a sales-against-plan chart, a channel mix chart and a sortable, searchable,
 * paginated orders table with row actions. Composes StateSurface for the empty
 * state; it never fetches data.
 */
export function RevenueDashboard1({
  channels,
  className,
  currency,
  error = false,
  kpis,
  labels: labelsProp,
  locale: localeProp,
  onExport,
  onPageChange,
  onPeriodChange,
  onRetry,
  onRowAction,
  onSearchChange,
  onSortChange,
  orders,
  pagination,
  pending = false,
  period,
  periodOptions,
  rowActions,
  sales,
  search = '',
  sort,
}: Readonly<RevenueDashboard1Props>) {
  const locale = useLocaleTag(localeProp)
  const labels = { ...defaultRevenueDashboard1Labels, ...labelsProp }

  if (pending) {
    return (
      <RevenueDashboard1Skeleton
        className={className}
        label={labels.loading}
        title={labels.title}
      />
    )
  }

  const formatter = createDashboardFormatter({ currency, locale })
  const isEmpty = kpis.length === 0 && sales.length === 0 && orders.length === 0
  const hasPlan = sales.some((point) => point.plan !== undefined)
  const hasRowActions = Boolean(onRowAction && rowActions?.length)
  const columnCount = hasRowActions ? 6 : 5
  const formatCurrency = (value: number) => formatter.value(value, 'currency')
  const salesSeries: ComboChartSeries<
    RevenueDashboard1Props['sales'][number]
  >[] = [
    ...channels.map((channel, index) => ({
      color: chartColor(index),
      id: channel.id,
      label: channel.label,
      mark: 'area' as const,
      value: (point: RevenueDashboard1Props['sales'][number]) =>
        point.values[channel.id],
    })),
    ...(hasPlan
      ? [
          {
            color: planColor,
            dashed: true,
            id: 'plan',
            label: labels.planSeries,
            mark: 'line' as const,
            value: (point: RevenueDashboard1Props['sales'][number]) =>
              point.plan,
          },
        ]
      : []),
  ]
  const mix = channels.map((channel) => ({
    id: channel.id,
    label: channel.label,
    total: sales.reduce(
      (sum, point) => sum + (point.values[channel.id] ?? 0),
      0,
    ),
  }))
  const ariaSort = (key: RevenueDashboard1SortKey) =>
    sort.key === key
      ? sort.direction === 'asc'
        ? 'ascending'
        : 'descending'
      : 'none'
  const changeSort = (key: RevenueDashboard1SortKey) =>
    onSortChange({
      direction: sort.key === key && sort.direction === 'asc' ? 'desc' : 'asc',
      key,
    })
  const sortHead = (
    key: RevenueDashboard1SortKey,
    label: string,
    right = false,
  ) => (
    <TableHead
      aria-sort={ariaSort(key)}
      className={right ? 'text-right' : undefined}
    >
      <SortButton
        active={sort.key === key}
        direction={sort.direction}
        label={labels.sortBy(label)}
        onClick={() => changeSort(key)}
      >
        {label}
      </SortButton>
    </TableHead>
  )

  return (
    <section
      aria-label={labels.title}
      className={cn('grid gap-4', className)}
      data-block="revenue-dashboard-1"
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
          <div className="grid items-start gap-4 xl:grid-cols-[2fr_1fr]">
            <DashboardPanel title={labels.salesTitle}>
              <ComboChart
                ariaDescription={labels.salesSummary(
                  sales.map((point) => ({
                    label: point.label,
                    total: formatCurrency(
                      channels.reduce(
                        (sum, channel) => sum + (point.values[channel.id] ?? 0),
                        0,
                      ),
                    ),
                  })),
                )}
                ariaLabel={labels.salesLabel}
                data={sales}
                formatValue={formatCurrency}
                height={220}
                series={salesSeries}
                stacked
                x={(point) => point.label}
              />
              <ChartLegend
                className="justify-center"
                items={salesSeries.map(
                  ({ color = planColor, id, label, mark }) => ({
                    color,
                    id,
                    label,
                    marker: mark === 'line' ? 'line' : 'solid',
                  }),
                )}
              />
            </DashboardPanel>
            <DashboardPanel title={labels.mixTitle}>
              <CategoryBarChart
                ariaDescription={labels.mixSummary(
                  mix.map((item) => ({
                    label: item.label,
                    total: formatCurrency(item.total),
                  })),
                )}
                ariaLabel={labels.mixLabel}
                color={(_, index) => chartColor(index)}
                data={mix}
                formatValue={formatCurrency}
                getKey={(item) => item.id}
                label={(item) => item.label}
                value={(item) => item.total}
              />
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
            title={labels.ordersTitle}
          >
            <Table aria-label={labels.ordersTitle}>
              <TableHeader>
                <TableRow>
                  <TableHead>{labels.columnOrder}</TableHead>
                  {sortHead('customer', labels.columnCustomer)}
                  <TableHead>{labels.columnStatus}</TableHead>
                  {sortHead('placedAt', labels.columnPlacedAt)}
                  {sortHead('total', labels.columnTotal, true)}
                  {hasRowActions ? (
                    <TableHead className="w-10">
                      <span className="sr-only">{labels.columnActions}</span>
                    </TableHead>
                  ) : null}
                </TableRow>
              </TableHeader>
              <TableBody>
                {orders.length === 0 ? (
                  <TableRow>
                    <TableCell className="text-center" colSpan={columnCount}>
                      <span className="text-muted-foreground">
                        {labels.noOrders}
                      </span>
                    </TableCell>
                  </TableRow>
                ) : (
                  orders.map((order) => (
                    <TableRow data-order={order.id} key={order.id}>
                      <TableCell className="font-medium">
                        {order.number}
                      </TableCell>
                      <TableCell>{order.customer}</TableCell>
                      <TableCell>
                        <StatusBadge status={order.status.tone}>
                          {order.status.label}
                        </StatusBadge>
                      </TableCell>
                      <TableCell>
                        <span className="text-muted-foreground">
                          {order.placedAt}
                        </span>
                      </TableCell>
                      <TableCell className="text-right tabular-nums">
                        {formatter.currency(order.total)}
                      </TableCell>
                      {hasRowActions && rowActions && onRowAction ? (
                        <TableCell className="text-right">
                          <DashboardRowActions
                            actions={rowActions}
                            label={labels.rowActionsFor(order.number)}
                            onAction={(actionId) =>
                              onRowAction(actionId, order.id)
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

function SortButton({
  active,
  children,
  direction,
  label,
  onClick,
}: Readonly<{
  active: boolean
  children: string
  direction: 'asc' | 'desc'
  label: string
  onClick: () => void
}>) {
  const Icon = direction === 'asc' ? ArrowUpIcon : ArrowDownIcon

  return (
    <Button
      aria-label={label}
      className="-ms-2.5"
      onClick={onClick}
      size="sm"
      variant="ghost"
    >
      {children}
      {active ? <Icon aria-hidden="true" /> : null}
    </Button>
  )
}
