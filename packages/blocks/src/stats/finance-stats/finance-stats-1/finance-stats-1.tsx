import {
  HandCoinsIcon,
  ReceiptIcon,
  ScalesIcon,
  WalletIcon,
} from '@phosphor-icons/react'
import {
  type AmountFormatOptions,
  formatAmount,
} from '@tc96/core/helpers/format'
import { Sparkline } from '@tc96/patterns/charts/sparkline'
import { TrendIndicator } from '@tc96/patterns/widgets/shared/trend-indicator'
import {
  Meter,
  MeterFooter,
  MeterIndicator,
  MeterLabel,
  MeterTrack,
  MeterValue,
} from '@tc96/primitives/meter'
import type { ReactElement } from 'react'
import { share } from '../../shared/share'
import { StatCaption } from '../../shared/stat-caption'
import { StatCard } from '../../shared/stat-card'
import { StatDays } from '../../shared/stat-days'
import { StatSplit } from '../../shared/stat-split'
import { StatsRow } from '../../shared/stats-row'
import { defaultFinanceStats1Labels } from './labels'
import type { FinanceStats1Props, FinanceStats1Summary } from './types'

/** Row of four financial stats: cash balance, amounts to receive, bills of the next days and the result of the month. */
export function FinanceStats1({
  format,
  labels: labelsProp,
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

  function cards({
    cash,
    payables,
    receivables,
    result,
  }: FinanceStats1Summary): ReactElement {
    const dueTotal = payables.days.reduce((sum, day) => sum + day.amount, 0)
    const dueToday =
      payables.days.find((day) => day.date === payables.today)?.amount ?? 0
    const largestDay = Math.max(0, ...payables.days.map((day) => day.amount))
    const largestFlow = Math.max(1, result.income, result.expenses)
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
      <>
        <StatCard
          format={amountFormat}
          icon={<WalletIcon />}
          id="cash"
          label={labels.cash}
          value={cash.balance}
          caption={
            <StatCaption>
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
            </StatCaption>
          }
        >
          {cash.history && cash.history.length > 1 ? (
            <Sparkline height={48} points={cash.history} />
          ) : null}
        </StatCard>
        <StatCard
          format={amountFormat}
          icon={<HandCoinsIcon />}
          id="receivables"
          label={labels.receivables}
          value={receivables.total}
          caption={
            <StatCaption
              alert={receivables.overdue > 0}
              value={write(receivables.overdue)}
            >
              {labels.overdue}
            </StatCaption>
          }
        >
          <div className="grid h-12 content-center">
            <StatSplit
              parts={[
                {
                  className: 'bg-muted-foreground/40',
                  id: 'open',
                  value: Math.max(0, receivables.total - receivables.overdue),
                },
                {
                  className: 'bg-destructive',
                  id: 'overdue',
                  value: receivables.overdue,
                },
              ]}
            />
          </div>
        </StatCard>
        <StatCard
          format={amountFormat}
          icon={<ReceiptIcon />}
          id="payables"
          label={labels.payables(payables.days.length)}
          value={dueTotal}
          caption={
            <StatCaption value={write(dueToday)}>{labels.dueToday}</StatCaption>
          }
        >
          <StatDays
            days={payables.days.map((day) => ({
              date: day.date,
              height: share(day.amount, largestDay),
              text: write(day.amount),
            }))}
            locale={format?.locale}
            today={payables.today}
          />
        </StatCard>
        <StatCard
          format={{ signDisplay: 'exceptZero', ...amountFormat }}
          icon={<ScalesIcon />}
          id="result"
          label={labels.result}
          value={result.income - result.expenses}
        >
          <div className="grid min-h-20 content-between gap-3">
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
          </div>
        </StatCard>
      </>
    )
  }

  return (
    <StatsRow data-block="finance-stats-1" labels={labels} {...props}>
      {summary ? cards(summary) : null}
    </StatsRow>
  )
}
