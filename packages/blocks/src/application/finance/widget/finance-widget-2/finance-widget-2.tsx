'use client'

import { formatAmount } from '@tc96/core/helpers/format'
import type { ReactElement, ReactNode } from 'react'
import { BarChart } from '@tc96/patterns/charts/bar-chart'
import { ChartLegend } from '@tc96/patterns/charts/chart-legend'
import { Amount } from '@tc96/patterns/widgets/shared/amount'
import { StatList } from '@tc96/patterns/widgets/shared/stat-list'
import { WidgetFrame } from '@tc96/patterns/widgets/shared/widget-frame'
import { FinanceWidget2Skeleton } from './finance-widget-2-skeleton'
import { defaultFinanceWidget2Labels } from './labels'
import type { CashFlowPoint, FinanceWidget2Props } from './types'

const pointLabel = (point: CashFlowPoint) => point.label
const pointIncome = (point: CashFlowPoint) => point.income
const pointExpenses = (point: CashFlowPoint) => point.expenses

const seriesName = (label: ReactNode, fallback: string) =>
  typeof label === 'string' ? label : fallback

/** Card with income, expenses and net totals and a bar chart by period. */
export function FinanceWidget2({
  action,
  className,
  data,
  error,
  expensesColor = 'var(--chart-2)',
  format,
  height = 160,
  incomeColor = 'var(--chart-1)',
  labels: labelsProp,
  onRetry,
  pending,
  title,
  ...props
}: Readonly<FinanceWidget2Props>): ReactElement {
  const labels = { ...defaultFinanceWidget2Labels, ...labelsProp }
  const income = data.reduce((sum, point) => sum + point.income, 0)
  const expenses = data.reduce((sum, point) => sum + point.expenses, 0)
  const net = income - expenses
  const amount = (value: number) => (
    <Amount value={value} {...(format ? { format } : {})} />
  )

  return (
    <WidgetFrame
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
      <StatList
        className="justify-center text-center"
        stats={[
          { id: 'income', label: labels.income, value: amount(income) },
          { id: 'expenses', label: labels.expenses, value: amount(expenses) },
          {
            id: 'net',
            label: labels.net,
            value: (
              <span
                className={net < 0 ? 'text-destructive-foreground' : undefined}
              >
                {amount(net)}
              </span>
            ),
          },
        ]}
      />
      <div className="grid gap-3">
        <div className="min-w-0" data-slot="cash-flow-widget-chart">
          <BarChart
            ariaLabel={
              labels.chart ?? (typeof title === 'string' ? title : 'Chart')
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
            { color: incomeColor, id: 'income', label: labels.income },
            { color: expensesColor, id: 'expenses', label: labels.expenses },
          ]}
        />
      </div>
    </WidgetFrame>
  )
}
