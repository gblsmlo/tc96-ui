'use client'

import { useLocaleFormat } from '@tc96/primitives/lib/locale'
import { ThumbsDownIcon, ThumbsUpIcon } from '@phosphor-icons/react'
import { formatAmount } from '@tc96/core/helpers/format'
import { StatList } from '@tc96/patterns/widgets/shared/stat-list'
import { Widget } from '@tc96/patterns/widgets/shared/widget'
import { widgetValueClassName } from '@tc96/patterns/widgets/shared/widget-scale'
import { Button } from '@tc96/primitives/button'
import {
  Meter,
  MeterFooter,
  MeterIndicator,
  MeterLabel,
  MeterTrack,
  MeterValue,
} from '@tc96/primitives/meter'
import { ToggleGroup, ToggleGroupItem } from '@tc96/primitives/toggle-group'
import { cn } from '@tc96/utils'
import type { ReactElement } from 'react'
import { PersonAvatar } from '../../shared/person-avatar'
import { FinanceWidget17Skeleton } from './finance-widget-17-skeleton'
import { defaultFinanceWidget17Labels } from './labels'
import type {
  FinanceWidget17Count,
  FinanceWidget17Props,
  FinanceWidget17Vote,
} from './types'

const voteIcons = { against: ThumbsDownIcon, for: ThumbsUpIcon }

const votes = ['for', 'against'] as const satisfies FinanceWidget17Vote[]

/** Card that asks whether to buy one wish: its price against the free money of the month, the months of saving that pay for it, the goal it delays, the vote of each person of the house and the buttons that decide. Every number arrives ready; the card only subtracts the price from the free money. */
export function FinanceWidget17({
  action,
  delay,
  error,
  format: formatProp,
  free,
  labels: labelsProp,
  name,
  onBuy,
  onDrop,
  onRetry,
  onTurnIntoGoal,
  onVote,
  onWait,
  pending,
  price,
  saving,
  title,
  voterId,
  voters = [],
  ...props
}: Readonly<FinanceWidget17Props>): ReactElement {
  const format = useLocaleFormat(formatProp)
  const labels = { ...defaultFinanceWidget17Labels, ...labelsProp }
  const written = (amount: number) =>
    formatAmount(amount, { maximumFractionDigits: 0, ...format })
  const plural = new Intl.PluralRules(format.locale)
  const counted = (text: FinanceWidget17Count, count: number) =>
    text[plural.select(count) === 'one' ? 'one' : 'other'].replace(
      '{count}',
      String(count),
    )
  const available = Math.max(0, free)
  const short = price > available
  const verdict = short
    ? labels.short.replace('{amount}', written(price - available))
    : labels.covered.replace('{amount}', written(available - price))
  const stats = [
    ...(saving
      ? [
          {
            id: 'saving',
            label: labels.monthly.replace('{amount}', written(saving.monthly)),
            value: counted(labels.months, saving.months),
          },
        ]
      : []),
    ...(delay
      ? [
          {
            id: 'delay',
            label: labels.delays.replace('{goal}', delay.goal),
            value: counted(labels.delay, delay.months),
          },
        ]
      : []),
  ]
  const decides = onBuy || onWait || onTurnIntoGoal || onDrop

  return (
    <Widget
      action={action}
      data-widget="purchase-decision"
      error={error}
      labels={labels}
      onRetry={onRetry}
      pending={pending}
      skeleton={<FinanceWidget17Skeleton />}
      title={title}
      {...props}
    >
      <div className="grid gap-1">
        <p className={widgetValueClassName.comfortable} data-slot="wish-price">
          {written(price)}
        </p>
        <p className="font-medium text-sm">{name}</p>
      </div>
      <div className="grid gap-2">
        <Meter
          data-slot="wish-free-money"
          getAriaValueText={() => written(free)}
          max={Math.max(price, 1)}
          value={available}
        >
          <MeterTrack>
            <MeterIndicator />
          </MeterTrack>
          <MeterFooter>
            <MeterLabel variant="caption">{labels.free}</MeterLabel>
            <MeterValue variant="caption">{() => written(free)}</MeterValue>
          </MeterFooter>
        </Meter>
        <p
          className={cn('text-sm', short && 'text-warning-foreground')}
          data-short={short ? '' : undefined}
          data-slot="wish-verdict"
        >
          {verdict}
        </p>
      </div>
      {stats.length ? <StatList stats={stats} /> : null}
      {voters.length ? (
        <ul
          aria-label={labels.votes}
          className="grid gap-3 border-t pt-4"
          data-slot="wish-votes"
        >
          {voters.map((voter) => {
            const Icon = voter.vote ? voteIcons[voter.vote] : null
            return (
              <li
                className="flex min-h-8 items-center justify-between gap-3"
                key={voter.id}
              >
                <span className="flex min-w-0 items-center gap-2">
                  <PersonAvatar person={voter} />
                  <span className="min-w-0 truncate font-medium text-sm">
                    {voter.label}
                  </span>
                </span>
                {onVote && voter.id === voterId ? (
                  <ToggleGroup
                    aria-label={labels.yourVote}
                    onValueChange={([vote]) =>
                      onVote(votes.find((item) => item === vote) ?? null)
                    }
                    size="sm"
                    value={voter.vote ? [voter.vote] : []}
                    variant="outline"
                  >
                    {votes.map((vote) => {
                      const VoteIcon = voteIcons[vote]
                      return (
                        <ToggleGroupItem key={vote} value={vote}>
                          <VoteIcon aria-hidden="true" />
                          {labels[vote]}
                        </ToggleGroupItem>
                      )
                    })}
                  </ToggleGroup>
                ) : (
                  <span
                    className={cn(
                      'flex shrink-0 items-center gap-1.5 text-sm',
                      !voter.vote && 'text-muted-foreground',
                    )}
                  >
                    {Icon ? (
                      <Icon aria-hidden="true" className="size-4" />
                    ) : null}
                    {voter.vote ? labels[voter.vote] : labels.notVoted}
                  </span>
                )}
              </li>
            )
          })}
        </ul>
      ) : null}
      {decides ? (
        <div
          className="flex flex-wrap gap-2 border-t pt-4"
          data-slot="wish-decision"
        >
          {onBuy ? <Button onClick={() => onBuy()}>{labels.buy}</Button> : null}
          {onWait ? (
            <Button onClick={() => onWait()} variant="outline">
              {labels.wait}
            </Button>
          ) : null}
          {onTurnIntoGoal ? (
            <Button onClick={() => onTurnIntoGoal()} variant="outline">
              {labels.toGoal}
            </Button>
          ) : null}
          {onDrop ? (
            <Button onClick={() => onDrop()} variant="ghost">
              {labels.drop}
            </Button>
          ) : null}
        </div>
      ) : null}
    </Widget>
  )
}
