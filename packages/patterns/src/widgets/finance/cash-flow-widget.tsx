'use client'

import { CardPanel } from '@tc96/primitives/card'
import {
  type AmountFormatOptions,
  formatAmount,
} from '@tc96/core/helpers/format'
import type { ComponentProps, ReactElement, ReactNode } from 'react'
import { useId } from 'react'
import { BarChart } from '../../charts/bar-chart'
import { ChartLegend } from '../../charts/chart-legend'
import { Amount } from '../shared/amount'
import { StatList } from '../shared/stat-list'
import { WidgetHeader } from '../shared/widget-header'
import { WidgetPeriodToggle } from '../shared/widget-period-toggle'
import { WidgetShell } from '../shared/widget-shell'
import type { WidgetPeriodOption } from '../types'

/** One period of the cash flow chart. */
export interface CashFlowPoint {
  /** Total spent in the period. */
  expenses: number
  /** Total received in the period. */
  income: number
  /** Axis and tooltip label of the period. */
  label: string
}

/** Props of `CashFlowWidget`. */
export interface CashFlowWidgetProps<
  TPeriod extends string = string,
> extends Omit<ComponentProps<'div'>, 'children' | 'title'> {
  /**
   * Accessible name of the chart. Defaults to the title when it is a string,
   * else `Chart`.
   */
  chartLabel?: string
  /** Periods in chart order. */
  data: readonly CashFlowPoint[]
  /** Bar color of the expenses. Defaults to `var(--chart-2)`. */
  expensesColor?: string
  /** Name of the expenses series. Defaults to `Outflow`. */
  expensesLabel?: ReactNode
  /** Intl formatting options for the amounts. */
  format?: AmountFormatOptions
  /** Chart height in pixels. Defaults to 160. */
  height?: number
  /** Bar color of the income. Defaults to `var(--chart-1)`. */
  incomeColor?: string
  /** Name of the income series. Defaults to `Inflow`. */
  incomeLabel?: ReactNode
  /** Name of the net result. Defaults to `Net`. */
  netLabel?: ReactNode
  /** Called with the chosen period. */
  onPeriodChange?: (period: TPeriod) => void
  /** Active period. */
  period?: TPeriod
  /** Accessible name of the period toggle. */
  periodLabel?: string
  /** Periods offered in the header toggle; no toggle when omitted. */
  periods?: readonly WidgetPeriodOption<TPeriod>[]
  /** Card heading; also names the card region. */
  title: ReactNode
}

const pointLabel = (point: CashFlowPoint) => point.label
const pointIncome = (point: CashFlowPoint) => point.income
const pointExpenses = (point: CashFlowPoint) => point.expenses

const seriesName = (label: ReactNode, fallback: string) =>
  typeof label === 'string' ? label : fallback

/** Card with income, expenses and net totals and a bar chart by period. */
export function CashFlowWidget<TPeriod extends string = string>({
  chartLabel,
  className,
  data,
  expensesColor = 'var(--chart-2)',
  expensesLabel = 'Outflow',
  format,
  height = 160,
  incomeColor = 'var(--chart-1)',
  incomeLabel = 'Inflow',
  netLabel = 'Net',
  onPeriodChange,
  period,
  periodLabel,
  periods,
  title,
  ...props
}: Readonly<CashFlowWidgetProps<TPeriod>>): ReactElement {
  const titleId = useId()
  const income = data.reduce((sum, point) => sum + point.income, 0)
  const expenses = data.reduce((sum, point) => sum + point.expenses, 0)
  const net = income - expenses
  const amount = (value: number) => (
    <Amount value={value} {...(format ? { format } : {})} />
  )

  return (
    <WidgetShell
      density="medium"
      aria-labelledby={titleId}
      className={className}
      data-widget="cash-flow"
      {...props}
    >
      <WidgetHeader
        action={
          periods?.length ? (
            <WidgetPeriodToggle
              options={periods}
              {...(period === undefined ? {} : { value: period })}
              {...(onPeriodChange ? { onValueChange: onPeriodChange } : {})}
              {...(periodLabel ? { 'aria-label': periodLabel } : {})}
            />
          ) : null
        }
        title={title}
        titleId={titleId}
      />
      <CardPanel className="grid gap-5">
        <StatList
          className="justify-center text-center"
          stats={[
            { id: 'income', label: incomeLabel, value: amount(income) },
            { id: 'expenses', label: expensesLabel, value: amount(expenses) },
            {
              id: 'net',
              label: netLabel,
              value: (
                <span
                  className={
                    net < 0 ? 'text-destructive-foreground' : undefined
                  }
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
                chartLabel ?? (typeof title === 'string' ? title : 'Chart')
              }
              data={data}
              formatValue={(value) => formatAmount(value, format)}
              height={height}
              series={[
                {
                  color: incomeColor,
                  id: 'income',
                  label: seriesName(incomeLabel, 'Inflow'),
                  value: pointIncome,
                },
                {
                  color: expensesColor,
                  id: 'expenses',
                  label: seriesName(expensesLabel, 'Outflow'),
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
              { color: incomeColor, id: 'income', label: incomeLabel },
              { color: expensesColor, id: 'expenses', label: expensesLabel },
            ]}
          />
        </div>
      </CardPanel>
    </WidgetShell>
  )
}
