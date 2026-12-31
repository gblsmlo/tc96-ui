import { useLocaleTag } from '@tc96/primitives/lib/locale'
import type { AmountFormatOptions } from '@tc96/core/helpers/format'
import { CategoryBarChart } from '@tc96/patterns/charts/category-bar-chart'
import { ChartLegend } from '@tc96/patterns/charts/chart-legend'
import {
  ComboChart,
  type ComboChartSeries,
} from '@tc96/patterns/charts/combo-chart'
import { StateSurface } from '@tc96/patterns/state-surface/composition/state-surface/state-surface'
import { TrendIndicator } from '@tc96/patterns/widgets/shared/trend-indicator'
import { Button } from '@tc96/primitives/button'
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
import { DashboardPanel } from '../../shared/dashboard-panel'
import {
  createDashboardFormatter,
  defaultDashboardCurrency,
  defaultDashboardLocale,
} from '../../shared/format'
import { createDateFormatter } from '../../shared/format-date'
import { createMoneyFormatter } from '../../shared/format-money'
import { FinanceDashboard2Skeleton } from './finance-dashboard-2-skeleton'
import { FinanceDashboard2TotalCard } from './finance-dashboard-2-total-card'
import { defaultFinanceDashboard2Labels } from './labels'
import type {
  FinanceDashboard2Month,
  FinanceDashboard2Props,
  FinanceDashboard2TotalId,
} from './types'

const incomeColor = 'var(--chart-2)'
const expensesColor = 'var(--chart-1)'
const savedColor = 'var(--chart-3)'

/**
 * The report of the money of a person or a house in a period: a header with
 * the period select and the export, the totals (income, expenses, what was
 * saved and the share of the income that was saved) with their change against
 * the period before, the months side by side, the expenses by category against
 * the period before and the largest expenses. Every number arrives ready: the
 * block adds nothing up and never fetches; `pending`, then `error`, take
 * precedence.
 */
export function FinanceDashboard2({
  categories,
  className,
  currency = defaultDashboardCurrency,
  error = false,
  labels: labelsProp,
  largestExpenses,
  locale: localeProp,
  months,
  onCategoryOpen,
  onExpenseOpen,
  onExport,
  onPeriodChange,
  onRetry,
  pending = false,
  period,
  periodOptions,
  totals,
}: Readonly<FinanceDashboard2Props>) {
  const locale = useLocaleTag(localeProp)
  const labels = { ...defaultFinanceDashboard2Labels, ...labelsProp }

  if (pending) {
    return (
      <FinanceDashboard2Skeleton
        className={className}
        label={labels.loading}
        title={labels.title}
      />
    )
  }

  const numbers = createMoneyFormatter({ currency, locale })
  const dates = createDateFormatter({ locale })
  const percentFormat = createDashboardFormatter({
    currency,
    locale,
  }).valueFormat('percent')
  const moneyFormat: AmountFormatOptions = {
    currency,
    locale,
    style: 'currency',
  }

  const totalCards: {
    change?: number
    format: AmountFormatOptions
    id: FinanceDashboard2TotalId
    lowerIsBetter?: boolean
    value: number | null
  }[] = totals
    ? [
        {
          change: totals.income.change,
          format: moneyFormat,
          id: 'income',
          value: totals.income.cents / 100,
        },
        {
          change: totals.expenses.change,
          format: moneyFormat,
          id: 'expenses',
          lowerIsBetter: true,
          value: totals.expenses.cents / 100,
        },
        {
          change: totals.saved.change,
          format: moneyFormat,
          id: 'saved',
          value: totals.saved.cents / 100,
        },
        {
          change: totals.savingsRate.change,
          format: percentFormat,
          id: 'savingsRate',
          value: totals.savingsRate.ratio,
        },
      ]
    : []

  const monthSeries: ComboChartSeries<FinanceDashboard2Month>[] = [
    {
      color: incomeColor,
      id: 'income',
      label: labels.incomeSeries,
      mark: 'bar',
      value: (month) => month.incomeCents,
    },
    {
      color: expensesColor,
      id: 'expenses',
      label: labels.expensesSeries,
      mark: 'bar',
      value: (month) => month.expensesCents,
    },
    {
      color: savedColor,
      id: 'saved',
      label: labels.savedSeries,
      mark: 'line',
      value: (month) => month.savedCents,
    },
  ]

  const isEmpty =
    totals === undefined &&
    months.length === 0 &&
    categories.length === 0 &&
    largestExpenses.length === 0

  return (
    <section
      aria-label={labels.title}
      className={cn('grid gap-4', className)}
      data-block="finance-dashboard-2"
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
          {totalCards.length > 0 ? (
            <ul
              aria-label={labels.totalsTitle}
              className="m-0 grid list-none gap-4 p-0 sm:grid-cols-2 xl:grid-cols-4"
            >
              {totalCards.map((card) => (
                <li className="min-w-0" key={card.id}>
                  <FinanceDashboard2TotalCard
                    {...card}
                    changeFormat={percentFormat}
                    label={labels.totals[card.id]}
                    noComparison={labels.noComparison}
                    noData={labels.noData}
                    toneLabels={labels.changeTone}
                    trendLabels={labels.trend}
                  />
                </li>
              ))}
            </ul>
          ) : null}
          <div className="grid items-start gap-4 xl:grid-cols-[3fr_2fr]">
            <DashboardPanel title={labels.monthsTitle}>
              {months.length === 0 ? (
                <p className="text-muted-foreground text-sm">
                  {labels.monthsEmpty}
                </p>
              ) : (
                <>
                  <ComboChart
                    ariaDescription={labels.monthsSummary(
                      months.map((month) => ({
                        expenses: numbers.cents(month.expensesCents),
                        income: numbers.cents(month.incomeCents),
                        month: dates.month(month.month),
                        saved: numbers.cents(month.savedCents),
                      })),
                    )}
                    ariaLabel={labels.monthsLabel}
                    data={months}
                    formatAxisValue={numbers.compactCents}
                    formatValue={numbers.cents}
                    height={260}
                    series={monthSeries}
                    x={(month) => dates.month(month.month)}
                  />
                  <ChartLegend
                    aria-label={labels.seriesLegend}
                    items={monthSeries.map(({ color, id, label, mark }) => ({
                      color: color ?? savedColor,
                      id,
                      label,
                      marker: mark === 'line' ? 'line' : 'solid',
                    }))}
                  />
                </>
              )}
            </DashboardPanel>
            <DashboardPanel title={labels.expensesTitle}>
              {largestExpenses.length === 0 ? (
                <p className="text-muted-foreground text-sm">
                  {labels.expensesEmpty}
                </p>
              ) : (
                <ol
                  aria-label={labels.expensesTitle}
                  className="m-0 grid list-none grid-cols-1 gap-3 p-0"
                >
                  {largestExpenses.map((expense) => (
                    <li
                      className="flex items-start justify-between gap-3"
                      data-expense={expense.id}
                      key={expense.id}
                    >
                      <div className="grid min-w-0 grid-cols-1 justify-items-start gap-0.5">
                        {onExpenseOpen ? (
                          <Button
                            aria-label={labels.openExpense(expense.title)}
                            className="max-w-full"
                            onClick={() => onExpenseOpen(expense.id)}
                            size="sm"
                            variant="link"
                          >
                            <span className="truncate">{expense.title}</span>
                          </Button>
                        ) : (
                          <span className="truncate font-medium text-sm">
                            {expense.title}
                          </span>
                        )}
                        <span className="truncate text-muted-foreground text-xs">
                          {labels.expenseMeta(
                            expense.category,
                            dates.fullDate(expense.date),
                          )}
                        </span>
                      </div>
                      <span className="shrink-0 font-medium text-sm tabular-nums">
                        {numbers.cents(expense.amountCents)}
                      </span>
                    </li>
                  ))}
                </ol>
              )}
            </DashboardPanel>
          </div>
          <DashboardPanel title={labels.categoriesTitle}>
            {categories.length === 0 ? (
              <p className="text-muted-foreground text-sm">
                {labels.categoriesEmpty}
              </p>
            ) : (
              <div className="grid items-start gap-4 lg:grid-cols-2">
                <CategoryBarChart
                  ariaDescription={labels.categoriesSummary(
                    categories.map((category) => ({
                      current: numbers.cents(category.cents),
                      name: category.name,
                      previous: numbers.cents(category.previousCents),
                    })),
                  )}
                  ariaLabel={labels.categoriesLabel}
                  color={expensesColor}
                  data={categories}
                  formatTooltip={(category) =>
                    labels.categoryTooltip(
                      category.name,
                      numbers.cents(category.cents),
                      numbers.cents(category.previousCents),
                    )
                  }
                  formatValue={numbers.compactCents}
                  getKey={(category) => category.id}
                  label={(category) => category.name}
                  value={(category) => category.cents}
                />
                <Table aria-label={labels.categoriesTitle}>
                  <TableHeader>
                    <TableRow>
                      <TableHead>{labels.columnCategory}</TableHead>
                      <TableHead className="text-right">
                        {labels.columnCurrent}
                      </TableHead>
                      <TableHead className="text-right">
                        {labels.columnPrevious}
                      </TableHead>
                      <TableHead className="text-right">
                        {labels.columnChange}
                      </TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {categories.map((category) => (
                      <TableRow data-category={category.id} key={category.id}>
                        <TableCell>
                          {onCategoryOpen ? (
                            <Button
                              aria-label={labels.openCategory(category.name)}
                              onClick={() => onCategoryOpen(category.id)}
                              size="sm"
                              variant="link"
                            >
                              {category.name}
                            </Button>
                          ) : (
                            <span className="font-medium">{category.name}</span>
                          )}
                        </TableCell>
                        <TableCell className="text-right tabular-nums">
                          {numbers.cents(category.cents)}
                        </TableCell>
                        <TableCell className="text-right tabular-nums">
                          <span className="text-muted-foreground">
                            {numbers.cents(category.previousCents)}
                          </span>
                        </TableCell>
                        <TableCell className="text-right">
                          {category.change === undefined ? (
                            <span className="text-muted-foreground">
                              {labels.noComparison}
                            </span>
                          ) : (
                            <TrendIndicator
                              format={percentFormat}
                              labels={labels.trend}
                              lowerIsBetter
                              value={category.change}
                            />
                          )}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            )}
          </DashboardPanel>
        </>
      )}
    </section>
  )
}
