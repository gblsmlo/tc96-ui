import { Grid } from '@tc96/primitives/grid'
import { IconFrame } from '@tc96/primitives/icon-frame'
import { propertyToneColor } from '@tc96/core/property-tone'
import {
  directionAppearance,
  propertyIcons,
} from '@tc96/primitives/lib/vocabulary'
import { propertyToneClassName } from '@tc96/patterns/properties/core'
import { MetricWidget } from '@tc96/patterns/stats/metric-widget'
import { cn } from '@tc96/utils'
import { type ReactElement, useMemo } from 'react'
import { statsLoadState } from '../shared/stats-load-state'
import { resolveStatsFinanceLabels } from './labels'
import {
  createStatsFinanceAmountFormatter,
  formatStatsFinanceDay,
  statsFinanceAccountStatusAppearance,
} from './stats-finance-options'
import { StatsFinanceSkeleton } from './stats-finance-skeleton'
import type {
  StatsFinanceAccountStatus,
  StatsFinanceLabels,
  StatsFinanceProps,
} from './types'

type Movement = 'in' | 'out'

function FramedIcon({ direction }: Readonly<{ direction?: Movement }>) {
  if (!direction)
    return (
      <IconFrame shape="rounded">
        <propertyIcons.balance aria-hidden="true" />
      </IconFrame>
    )
  const { icon: Icon, tone } = directionAppearance[direction]
  return (
    <IconFrame color={propertyToneColor[tone]} shape="rounded">
      <Icon aria-hidden="true" />
    </IconFrame>
  )
}

function ReconciliationStatus({
  account,
  labels,
  status,
}: Readonly<{
  account: string
  labels: StatsFinanceLabels
  status: StatsFinanceAccountStatus
}>) {
  const { icon: Icon, tone } = statsFinanceAccountStatusAppearance[status]
  return (
    <span
      className="flex items-center gap-1.5"
      data-slot="stats-finance-account-status"
      data-status={status}
    >
      <Icon
        aria-hidden="true"
        className={cn('size-4 shrink-0', propertyToneClassName[tone])}
      />
      <span>{labels.accountStatuses[status]}</span>
      <span className="sr-only">
        {labels.accountStatusDescriptions[status](account)}
      </span>
    </span>
  )
}

/**
 * The financial summary of a bank statement period: opening balance, inflow,
 * outflow and closing balance, with the account status and the comparison
 * against the previous period when given. Composes `Grid`, `MetricWidget` and
 * `IconFrame`. It never fetches, reconciles or converts amounts; the summary
 * arrives prepared, in cents.
 */
export function StatsFinance({
  className,
  currency = 'BRL',
  error,
  labels: labelsProp,
  locale = 'pt-BR',
  onRetry,
  pending,
  summary,
}: Readonly<StatsFinanceProps>): ReactElement {
  const labels = useMemo(
    () => resolveStatsFinanceLabels(labelsProp),
    [labelsProp],
  )
  const formatAmount = useMemo(
    () => createStatsFinanceAmountFormatter(currency, locale),
    [currency, locale],
  )

  const loadState = statsLoadState({
    error,
    labels,
    onRetry,
    pending,
    skeleton: <StatsFinanceSkeleton label={labels.loading} />,
  })

  if (loadState)
    return (
      <section aria-label={labels.title} className={className}>
        {loadState}
      </section>
    )

  const movement = (direction: Movement) => {
    const inflow = direction === 'in'
    return (
      <MetricWidget
        className="h-full"
        change={inflow ? summary.inflowChange : summary.outflowChange}
        changeFormat={{ locale, maximumFractionDigits: 1, style: 'percent' }}
        changeLabel={
          summary.previousPeriod
            ? labels.versus(summary.previousPeriod)
            : undefined
        }
        data-direction={direction}
        icon={<FramedIcon direction={direction} />}
        label={inflow ? labels.inflow : labels.outflow}
        size="sm"
        value={formatAmount(
          inflow ? summary.inflowCents : summary.outflowCents,
          direction,
        )}
      />
    )
  }

  const ofOneAccount = summary.scope === 'account'
  const account = ofOneAccount ? summary.account : undefined
  const caption = (
    day: string,
    aggregate: (aggregateDay: string) => string,
  ) => {
    if (account) return labels.accountBalanceOn(account, day)
    return ofOneAccount ? labels.on(day) : aggregate(day)
  }
  const openingCaption = caption(
    formatStatsFinanceDay(summary.from, locale),
    labels.aggregateBalanceOn,
  )
  const closingCaption = caption(
    formatStatsFinanceDay(summary.to, locale),
    labels.aggregateBankBalanceOn,
  )

  return (
    <Grid
      className={cn('list-none *:min-w-0', className)}
      columns={4}
      data-slot="stats-finance"
      gap="4"
      render={<ul aria-label={labels.title} />}
    >
      <li>
        <MetricWidget
          className="h-full"
          changeLabel={openingCaption}
          icon={<FramedIcon />}
          label={labels.openingBalance}
          size="sm"
          value={formatAmount(summary.openingBalanceCents)}
        />
      </li>
      <li>{movement('in')}</li>
      <li>{movement('out')}</li>
      <li>
        <MetricWidget
          className="h-full"
          changeLabel={
            account && summary.scope === 'account' && summary.status ? (
              <span className="grid gap-1">
                <span>{closingCaption}</span>
                <ReconciliationStatus
                  account={account}
                  labels={labels}
                  status={summary.status}
                />
              </span>
            ) : (
              closingCaption
            )
          }
          icon={<FramedIcon />}
          label={labels.closingBalance}
          size="sm"
          value={formatAmount(summary.closingBalanceCents)}
        />
      </li>
    </Grid>
  )
}
