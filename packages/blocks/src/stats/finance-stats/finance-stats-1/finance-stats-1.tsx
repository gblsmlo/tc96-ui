import {
  HandCoinsIcon,
  ReceiptIcon,
  ScalesIcon,
  WalletIcon,
} from '@phosphor-icons/react'
import { parseCalendarDateKey } from '@tc96/core/helpers/calendar-date'
import { formatDate } from '@tc96/core/helpers/date'
import {
  type AmountFormatOptions,
  formatAmount,
} from '@tc96/core/helpers/format'
import { Sparkline } from '@tc96/patterns/charts/sparkline'
import { TrendIndicator } from '@tc96/patterns/widgets/shared/trend-indicator'
import { Widget } from '@tc96/patterns/widgets/shared/widget'
import {
  Meter,
  MeterFooter,
  MeterIndicator,
  MeterLabel,
  MeterTrack,
  MeterValue,
} from '@tc96/primitives/meter'
import { cn } from '@tc96/utils'
import type { ReactElement } from 'react'
import { FinanceStats1Card } from './finance-stats-1-card'
import { FinanceStats1Skeleton } from './finance-stats-1-skeleton'
import { defaultFinanceStats1Labels } from './labels'
import type { FinanceStats1Props } from './types'

const gridClassName =
  'm-0 grid list-none grid-cols-1 gap-4 p-0 @lg:grid-cols-2 @5xl:grid-cols-4'
const captionClassName =
  'flex min-h-5 flex-wrap items-center gap-x-1.5 text-muted-foreground text-sm'

const share = (value: number, total: number) =>
  total > 0 ? Math.min(100, Math.max(0, (value / total) * 100)) : 0

/** Row of four financial stats: cash balance, amounts to receive, bills of the next days and the result of the month. */
export function FinanceStats1({
  className,
  error = false,
  format,
  labels: labelsProp,
  onRetry,
  pending = false,
  summary,
  ...props
}: Readonly<FinanceStats1Props>): ReactElement {
  const labels = { ...defaultFinanceStats1Labels, ...labelsProp }
  const amountFormat: AmountFormatOptions = {
    maximumFractionDigits: 0,
    ...format,
  }
  const locale = format?.locale ? { locale: format.locale } : {}
  const write = (amount: number) => formatAmount(amount, amountFormat)

  function content(): ReactElement {
    if (pending)
      return (
        <FinanceStats1Skeleton
          className={gridClassName}
          label={labels.loading}
        />
      )
    if (error || !summary)
      return (
        <Widget
          empty={labels.empty}
          error={error}
          labels={labels}
          onRetry={onRetry}
          title={labels.title}
        />
      )

    const { cash, payables, receivables, result } = summary
    const dueTotal = payables.days.reduce((sum, day) => sum + day.amount, 0)
    const dueToday =
      payables.days.find((day) => day.date === payables.today)?.amount ?? 0
    const largestDay = Math.max(0, ...payables.days.map((day) => day.amount))
    const largestFlow = Math.max(1, result.income, result.expenses)
    const overdueShare = share(receivables.overdue, receivables.total)
    const flows = [
      {
        amount: result.income,
        color: 'bg-success',
        id: 'income',
        label: labels.income,
      },
      {
        amount: result.expenses,
        color: 'bg-muted-foreground',
        id: 'expenses',
        label: labels.expenses,
      },
    ]

    return (
      <ul aria-label={labels.title} className={gridClassName}>
        <li className="min-w-0">
          <FinanceStats1Card
            format={amountFormat}
            icon={<WalletIcon />}
            id="cash"
            label={labels.cash}
            value={cash.balance}
          >
            <p className={captionClassName}>
              {cash.change === undefined ? null : (
                <>
                  <TrendIndicator
                    format={{
                      ...locale,
                      maximumFractionDigits: 1,
                      style: 'percent',
                    }}
                    labels={labels.trend}
                    value={cash.change}
                  />
                  {labels.cashChange}
                </>
              )}
            </p>
            <Sparkline height={48} points={cash.history ?? []} />
          </FinanceStats1Card>
        </li>
        <li className="min-w-0">
          <FinanceStats1Card
            format={amountFormat}
            icon={<HandCoinsIcon />}
            id="receivables"
            label={labels.receivables}
            value={receivables.total}
          >
            <p className={captionClassName}>
              <span
                className={cn(
                  'font-medium tabular-nums',
                  receivables.overdue > 0 && 'text-destructive-foreground',
                )}
              >
                {write(receivables.overdue)}
              </span>
              {labels.overdue}
            </p>
            <div
              aria-hidden="true"
              className="flex h-12 items-center gap-0.5"
              data-slot="receivables-split"
            >
              <span
                className="h-3 rounded-sm bg-muted-foreground/40"
                style={{ width: `${100 - overdueShare}%` }}
              />
              <span
                className="h-3 rounded-sm bg-destructive"
                style={{ width: `${overdueShare}%` }}
              />
            </div>
          </FinanceStats1Card>
        </li>
        <li className="min-w-0">
          <FinanceStats1Card
            format={amountFormat}
            icon={<ReceiptIcon />}
            id="payables"
            label={labels.payables(payables.days.length)}
            value={dueTotal}
          >
            <p className={captionClassName}>
              <span className="font-medium text-foreground tabular-nums">
                {write(dueToday)}
              </span>
              {labels.dueToday}
            </p>
            <ol className="m-0 flex h-12 list-none gap-1.5 p-0">
              {payables.days.map((day) => {
                const date = parseCalendarDateKey(day.date)
                const isToday = day.date === payables.today
                return (
                  <li
                    className="flex min-w-0 flex-1 flex-col gap-1"
                    data-today={isToday}
                    key={day.date}
                  >
                    <span className="sr-only">
                      {date ? formatDate(date, 'dayFull', locale) : day.date}:{' '}
                      {write(day.amount)}
                    </span>
                    <span aria-hidden="true" className="flex flex-1 items-end">
                      <span
                        className={cn(
                          'min-h-0.5 w-full rounded-sm',
                          isToday ? 'bg-chart-1' : 'bg-muted-foreground/40',
                        )}
                        style={{ height: `${share(day.amount, largestDay)}%` }}
                      />
                    </span>
                    <span
                      aria-hidden="true"
                      className={cn(
                        'text-center text-xs leading-none tabular-nums',
                        isToday
                          ? 'font-medium text-foreground'
                          : 'text-muted-foreground',
                      )}
                    >
                      {date?.day}
                    </span>
                  </li>
                )
              })}
            </ol>
          </FinanceStats1Card>
        </li>
        <li className="min-w-0">
          <FinanceStats1Card
            format={{ signDisplay: 'exceptZero', ...amountFormat }}
            icon={<ScalesIcon />}
            id="result"
            label={labels.result}
            value={result.income - result.expenses}
          >
            {flows.map((flow) => (
              <Meter
                className="gap-1"
                getAriaValueText={() => write(flow.amount)}
                key={flow.id}
                max={largestFlow}
                value={flow.amount}
              >
                <MeterFooter>
                  <MeterLabel variant="caption">{flow.label}</MeterLabel>
                  <MeterValue variant="caption">
                    {() => write(flow.amount)}
                  </MeterValue>
                </MeterFooter>
                <MeterTrack>
                  <MeterIndicator className={flow.color} />
                </MeterTrack>
              </Meter>
            ))}
          </FinanceStats1Card>
        </li>
      </ul>
    )
  }

  return (
    <div
      className={cn('@container min-w-0', className)}
      data-block="finance-stats-1"
      {...props}
    >
      {content()}
    </div>
  )
}
