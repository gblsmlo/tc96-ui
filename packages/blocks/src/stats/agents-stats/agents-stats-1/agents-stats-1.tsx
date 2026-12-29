import {
  CheckCircleIcon,
  CoinsIcon,
  PlayIcon,
  UserCheckIcon,
} from '@phosphor-icons/react'
import { formatRelativeTime, parseIsoDate } from '@tc96/core/helpers/date'
import {
  type AmountFormatOptions,
  formatAmount,
} from '@tc96/core/helpers/format'
import { Sparkline } from '@tc96/patterns/charts/sparkline'
import { Meter, MeterIndicator, MeterTrack } from '@tc96/primitives/meter'
import { type ReactElement, useState } from 'react'
import { StatCaption } from '../../shared/stat-caption'
import { StatCard } from '../../shared/stat-card'
import { type StatDay, StatDays } from '../../shared/stat-days'
import { StatsRow } from '../../shared/stats-row'
import { defaultAgentsStats1Labels } from './labels'
import type {
  AgentsStats1Props,
  AgentsStats1SuccessDay,
  AgentsStats1Summary,
} from './types'

function successRate(day: AgentsStats1SuccessDay | undefined): number | null {
  const finished = day ? day.succeeded + day.failed : 0
  return day && finished > 0 ? day.succeeded / finished : null
}

/** Row of four stats of AI agents: what waits for a person, the runs of today, the success rate and the cost of the month. */
export function AgentsStats1({
  format,
  labels: labelsProp,
  now,
  summary,
  ...props
}: Readonly<AgentsStats1Props>): ReactElement {
  const [mountedAt] = useState(() => new Date())
  const labels = { ...defaultAgentsStats1Labels, ...labelsProp }
  const locale = format?.locale ? { locale: format.locale } : {}
  const amountFormat: AmountFormatOptions = {
    maximumFractionDigits: 0,
    ...format,
  }
  const countFormat: AmountFormatOptions = { ...locale, style: 'decimal' }
  const rateFormat: AmountFormatOptions = {
    ...locale,
    maximumFractionDigits: 1,
    style: 'percent',
  }
  const writeAmount = (amount: number) => formatAmount(amount, amountFormat)
  const writeCount = (count: number) => formatAmount(count, countFormat)

  function drawDay(day: AgentsStats1SuccessDay, target: number): StatDay {
    const rate = successRate(day)
    if (rate === null)
      return {
        className: 'bg-muted-foreground/40',
        date: day.date,
        height: 0,
        text: labels.noRuns,
      }
    const reached = rate >= target
    return {
      className: reached ? 'bg-success' : 'bg-destructive',
      date: day.date,
      height: reached ? 100 : 50,
      text: formatAmount(rate, rateFormat),
    }
  }

  function cards({
    attention,
    cost,
    runs,
    success,
    today,
  }: AgentsStats1Summary): ReactElement {
    const since = parseIsoDate(attention.waitingSince)
    const waiting = attention.approvals + attention.questions
    const currentDay = success.days.find((day) => day.date === today)
    const failed = currentDay?.failed ?? 0
    const requests = [
      {
        count: attention.approvals,
        id: 'approvals',
        label: labels.approvals,
      },
      {
        count: attention.questions,
        id: 'questions',
        label: labels.questions,
      },
    ]

    return (
      <>
        <StatCard
          format={countFormat}
          icon={<UserCheckIcon />}
          id="attention"
          label={labels.attention}
          value={waiting}
          caption={
            <StatCaption>
              {since && waiting > 0
                ? labels.waitingSince(
                    formatRelativeTime(since, now ?? mountedAt, format?.locale),
                  )
                : null}
            </StatCaption>
          }
        >
          <dl className="m-0 grid h-12 content-center gap-0.5 text-sm">
            {requests.map((request) => (
              <div className="flex justify-between gap-2" key={request.id}>
                <dt className="truncate text-muted-foreground">
                  {request.label}
                </dt>
                <dd className="m-0 font-medium tabular-nums">
                  {writeCount(request.count)}
                </dd>
              </div>
            ))}
          </dl>
        </StatCard>
        <StatCard
          format={countFormat}
          icon={<PlayIcon />}
          id="runs"
          label={labels.runs}
          value={runs.today}
          caption={
            <StatCaption value={writeCount(runs.running)}>
              {labels.running}
            </StatCaption>
          }
        >
          {runs.history && runs.history.length > 1 ? (
            <Sparkline height={48} points={runs.history} />
          ) : null}
        </StatCard>
        <StatCard
          format={rateFormat}
          icon={<CheckCircleIcon />}
          id="success"
          label={labels.success}
          noValue={labels.noRuns}
          value={successRate(currentDay)}
          caption={
            <StatCaption alert={failed > 0} value={writeCount(failed)}>
              {labels.failed(failed)}
            </StatCaption>
          }
        >
          <StatDays
            days={success.days.map((day) => drawDay(day, success.target))}
            locale={format?.locale}
            today={today}
          />
        </StatCard>
        <StatCard
          format={amountFormat}
          icon={<CoinsIcon />}
          id="cost"
          label={labels.cost}
          value={cost.spent}
          caption={
            <StatCaption>
              {cost.budget === undefined
                ? null
                : labels.budget(writeAmount(cost.budget))}
            </StatCaption>
          }
        >
          {cost.budget === undefined ? null : (
            <div className="grid h-12 content-center">
              <Meter
                aria-label={labels.budgetUsed}
                getAriaValueText={() => writeAmount(cost.spent)}
                max={Math.max(1, cost.budget)}
                value={Math.min(cost.spent, Math.max(1, cost.budget))}
              >
                <MeterTrack>
                  <MeterIndicator
                    className={
                      cost.spent > cost.budget ? 'bg-destructive' : 'bg-chart-1'
                    }
                  />
                </MeterTrack>
              </Meter>
            </div>
          )}
        </StatCard>
      </>
    )
  }

  return (
    <StatsRow data-block="agents-stats-1" labels={labels} {...props}>
      {summary ? cards(summary) : null}
    </StatsRow>
  )
}
