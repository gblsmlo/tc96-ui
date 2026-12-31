'use client'

import { useLocaleFormat } from '@tc96/primitives/lib/locale'
import { formatAmount } from '@tc96/core/helpers/format'
import type { ReactElement, ReactNode } from 'react'
import { BarChart } from '@tc96/patterns/charts/bar-chart'
import { ChartLegend } from '@tc96/patterns/charts/chart-legend'
import { Amount } from '@tc96/patterns/widgets/shared/amount'
import { Widget } from '@tc96/patterns/widgets/shared/widget'
import { widgetValueClassName } from '@tc96/patterns/widgets/shared/widget-scale'
import { cn } from '@tc96/utils'
import { FinanceWidget2Skeleton } from './finance-widget-2-skeleton'
import { defaultFinanceWidget2Labels } from './labels'
import type { CashFlowPoint, FinanceWidget2Props } from './types'

const pointLabel = (point: CashFlowPoint) => point.label
const pointIncome = (point: CashFlowPoint) => point.income
const pointExpenses = (point: CashFlowPoint) => point.expenses

const seriesName = (label: ReactNode, fallback: string) =>
  typeof label === 'string' ? label : fallback

/** Card with the net result over a bar chart by period, whose legend carries the totals of income and expenses. */
export function FinanceWidget2({
  action,
  className,
  data,
  error,
  expensesColor = 'var(--chart-2)',
  format: formatProp,
  height = 160,
  incomeColor = 'var(--chart-1)',
  labels: labelsProp,
  onRetry,
  pending,
  title,
  ...props
}: Readonly<FinanceWidget2Props>): ReactElement {
  const format = useLocaleFormat(formatProp)
  const labels = { ...defaultFinanceWidget2Labels, ...labelsProp }
  const income = data.reduce((sum, point) => sum + point.income, 0)
  const expenses = data.reduce((sum, point) => sum + point.expenses, 0)
  const net = income - expenses
  const written = (amount: number) =>
    formatAmount(amount, { maximumFractionDigits: 0, ...format })

  return (
    <Widget
      action={action}
      empty={data.length ? undefined : labels.empty}
      error={error}
      labels={labels}
      onRetry={onRetry}
      pending={pending}
      skeleton={<FinanceWidget2Skeleton />}
      title={title}
      className={className}
      data-widget="cash-flow"
      {...props}
    >
      <Amount
        className={cn(
          widgetValueClassName.comfortable,
          net < 0 && 'text-destructive-foreground',
        )}
        format={{ maximumFractionDigits: 0, ...format }}
        label={labels.net}
        value={net}
      />
      <div className="grid gap-3">
        <div className="min-w-0" data-slot="cash-flow-widget-chart">
          <BarChart
            ariaLabel={
              labelsProp?.chart ??
              (typeof title === 'string' ? title : labels.chart)
            }
            data={data}
            formatValue={(value) => formatAmount(value, format)}
            height={height}
            series={[
              {
                color: incomeColor,
                id: 'income',
                label: seriesName(labels.income, 'Inflow'),
                value: pointIncome,
              },
              {
                color: expensesColor,
                id: 'expenses',
                label: seriesName(labels.expenses, 'Outflow'),
                value: pointExpenses,
              },
            ]}
            showValueAxis={false}
            x={pointLabel}
          />
        </div>
        <ChartLegend
          className="justify-center"
          data-slot="cash-flow-legend"
          items={[
            {
              color: incomeColor,
              id: 'income',
              label: labels.income,
              value: written(income),
            },
            {
              color: expensesColor,
              id: 'expenses',
              label: labels.expenses,
              value: written(expenses),
            },
          ]}
        />
      </div>
    </Widget>
  )
}
