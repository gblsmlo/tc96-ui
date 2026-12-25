import { getInitials } from '@tc96/core/helpers/initials'
import { List } from '@tc96/patterns/list/composition/list/list'
import { StateSurface } from '@tc96/patterns/state-surface/composition/state-surface/state-surface'
import { Amount } from '@tc96/patterns/widgets/shared/amount'
import { TrendIndicator } from '@tc96/patterns/widgets/shared/trend-indicator'
import { cn } from '@tc96/utils'
import { widgetLoadState } from '../../shared/load-state'
import { defaultKpiWidget1Labels } from './labels'
import { KpiWidget1Skeleton } from './kpi-widget-1-skeleton'
import type { KpiWidget1Metric, KpiWidget1Props } from './types'

function amountFormat(
  kind: KpiWidget1Metric['kind'],
  currency: string,
  locale: string,
) {
  if (kind === 'currency')
    return { currency, locale, style: 'currency' as const }
  if (kind === 'percent')
    return { locale, maximumFractionDigits: 1, style: 'percent' as const }
  return { locale, style: 'decimal' as const }
}

/** List of business metrics: one `List` row per metric with its value as an `Amount` and, when it has a `change`, a `TrendIndicator`. Composes `List`, `Amount`, `TrendIndicator` and `StateSurface`. It never fetches or formats on its own beyond the locale: the app passes prepared metrics. Loading, error and empty are its own; the precedence is `pending`, then `error`, then empty. */
export function KpiWidget1({
  error,
  onRetry,
  pending,
  className,
  currency = 'BRL',
  labels: labelsProp,
  locale = 'en-US',
  metrics,
}: Readonly<KpiWidget1Props>) {
  const labels = { ...defaultKpiWidget1Labels, ...labelsProp }
  const loadState = widgetLoadState({
    error,
    labels,
    onRetry,
    pending,
    skeleton: <KpiWidget1Skeleton label={labels.loading} />,
  })

  if (loadState)
    return (
      <section aria-label={labels.title} className={className}>
        {loadState}
      </section>
    )

  if (metrics.length === 0) {
    return (
      <StateSurface
        className={className}
        description={labels.emptyDescription}
        kind="empty"
        title={labels.emptyTitle}
      />
    )
  }

  return (
    <ul
      aria-label={labels.title}
      className={cn('grid list-none gap-2', className)}
    >
      {metrics.map((metric) => (
        <List
          actions={
            <span className="flex items-center gap-3">
              <Amount
                className="font-medium text-sm"
                format={amountFormat(metric.kind, currency, locale)}
                value={metric.value}
              />
              {metric.change === undefined ? null : (
                <TrendIndicator
                  className="min-w-18 justify-end"
                  format={{
                    locale,
                    maximumFractionDigits: 1,
                    style: 'percent',
                  }}
                  labels={labels.trend}
                  value={metric.change}
                />
              )}
            </span>
          }
          description={metric.description}
          icon={
            metric.icon ?? (
              <span className="font-medium text-xs">
                {getInitials(metric.name)}
              </span>
            )
          }
          key={metric.id}
          render={<li data-metric={metric.id} />}
          title={metric.name}
        />
      ))}
    </ul>
  )
}
