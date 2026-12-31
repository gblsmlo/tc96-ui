'use client'

import { useLocaleFormat } from '@tc96/primitives/lib/locale'
import { formatAmount } from '@tc96/core/helpers/format'
import { cn } from '@tc96/utils'
import type { ReactElement } from 'react'
import { AreaChart } from '@tc96/patterns/charts/area-chart'
import { Amount } from '@tc96/patterns/widgets/shared/amount'
import { TrendIndicator } from '@tc96/patterns/widgets/shared/trend-indicator'
import { Widget } from '@tc96/patterns/widgets/shared/widget'
import {
  widgetTextClassName,
  widgetValueClassName,
} from '@tc96/patterns/widgets/shared/widget-scale'
import { FinanceWidget9Skeleton } from './finance-widget-9-skeleton'
import { defaultFinanceWidget9Labels } from './labels'
import type { BalancePoint, FinanceWidget9Props } from './types'

const pointLabel = (point: BalancePoint) => point.label
const pointValue = (point: BalancePoint) => point.value

/** Card with the current balance, its change and an area chart of its history. */
export function FinanceWidget9({
  action,
  change,
  changeFormat,
  color = 'var(--chart-1)',
  data,
  density = 'comfortable',
  error,
  format: formatProp,
  height = 160,
  labels: labelsProp,
  onRetry,
  pending,
  title,
  value,
  ...props
}: Readonly<FinanceWidget9Props>): ReactElement {
  const format = useLocaleFormat(formatProp)
  const labels = { ...defaultFinanceWidget9Labels, ...labelsProp }
  const chartName =
    labels.chart ?? (typeof title === 'string' ? title : 'Chart')

  return (
    <Widget
      action={action}
      data-widget="balance"
      density={density}
      empty={data.length ? undefined : labels.empty}
      error={error}
      labels={labels}
      onRetry={onRetry}
      pending={pending}
      skeleton={<FinanceWidget9Skeleton />}
      title={title}
      {...props}
    >
      <div className="grid gap-2">
        <Amount
          className={widgetValueClassName[density]}
          dimFraction
          value={value}
          format={format}
        />
        {change === undefined ? null : (
          <div
            className={cn('flex items-center gap-2', widgetTextClassName.label)}
          >
            <TrendIndicator
              value={change}
              {...(changeFormat ? { format: changeFormat } : {})}
              {...(labels.trend ? { labels: labels.trend } : {})}
            />
            {labels.change}
          </div>
        )}
      </div>
      <div className="min-w-0" data-slot="balance-widget-chart">
        <AreaChart
          ariaLabel={chartName}
          baseline="data"
          data={data}
          formatValue={(amount) => formatAmount(amount, format)}
          height={height}
          series={[
            { color, id: 'balance', label: chartName, value: pointValue },
          ]}
          showValueAxis={false}
          x={pointLabel}
        />
      </div>
    </Widget>
  )
}
