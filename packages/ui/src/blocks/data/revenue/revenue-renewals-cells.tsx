import { Avatar, AvatarFallback, AvatarImage } from '@tc96/ui/avatar'
import { getInitials } from '@tc96/ui/helpers/initials'
import { IconFrame } from '@tc96/ui/icon-frame'
import type { PropertyOption } from '@tc96/ui/patterns/properties/core'
import { cn } from '@tc96/utils'
import { DataSelect } from '../shared/properties/data-properties'
import type { TableFormatter } from '../shared/table/format'
import type {
  RevenueRenewal,
  RevenueRenewalsHealth,
  RevenueRenewalsLabels,
  RevenueRenewalsRisk,
  RevenueRenewalsStage,
  RevenueRenewalsUrgency,
} from './types'

const selectedText = 'in-data-[state=selected]:text-foreground'

const healthBars = {
  'at-risk': 'bg-destructive',
  healthy: 'bg-success',
  watchlist: 'bg-warning',
} as const satisfies Record<RevenueRenewalsHealth, string>

export const revenueRenewalsRiskRank = {
  critical: 3,
  high: 2,
  low: 0,
  medium: 1,
} as const satisfies Record<RevenueRenewalsRisk, number>

export const healthLevel = (health: number): RevenueRenewalsHealth =>
  health < 0.55 ? 'at-risk' : health < 0.75 ? 'watchlist' : 'healthy'

export const urgencyOf = (days: number): RevenueRenewalsUrgency =>
  days < 0 ? 'overdue' : days <= 30 ? 'soon' : 'later'

const dueTone = (days: number) =>
  days <= 14
    ? 'text-destructive-foreground'
    : days <= 30
      ? 'text-warning-foreground'
      : 'text-foreground'

/** Cell with the logo or initial, the name and the owner of an account. */
export function AccountCell({
  labels,
  renewal,
}: Readonly<{
  /** Resolved texts of the block, with every key present. */
  labels: RevenueRenewalsLabels
  /** The renewal row the cell renders. */
  renewal: RevenueRenewal
}>) {
  const { account, owner } = renewal

  return (
    <div className="flex min-w-0 items-center gap-3">
      <IconFrame shape="rounded" size="sm">
        {account.logoUrl ? (
          <img alt="" className="size-5 object-contain" src={account.logoUrl} />
        ) : (
          <span aria-hidden="true" className="font-semibold text-sm">
            {getInitials(account.name).slice(0, 1)}
          </span>
        )}
      </IconFrame>
      <span className="grid min-w-0 gap-0.5">
        <span className="truncate font-medium">{account.name}</span>
        <span className="flex min-w-0 items-center gap-1.5 text-muted-foreground">
          <span aria-hidden="true" className="text-foreground">
            <Avatar className="size-4">
              {owner.imageUrl ? (
                <AvatarImage alt="" src={owner.imageUrl} />
              ) : null}
              <AvatarFallback className="text-[0.5rem]">
                {getInitials(owner.label)}
              </AvatarFallback>
            </Avatar>
          </span>
          <span className="truncate">{owner.label}</span>
          <span aria-hidden="true">·</span>
          <span className="truncate">{labels.segments[account.segment]}</span>
        </span>
      </span>
    </div>
  )
}

/**
 * Cell with how long is left to the renewal, tinted by urgency, and the renewal
 * date.
 */
export function RenewalCell({
  formatter,
  labels,
  renewal,
}: Readonly<{
  /**
   * Formatter for numbers, currency, percentages and dates, built from `locale`
   * and `currency`.
   */
  formatter: TableFormatter
  /** Resolved texts of the block, with every key present. */
  labels: RevenueRenewalsLabels
  /** The renewal row the cell renders. */
  renewal: RevenueRenewal
}>) {
  const urgency = urgencyOf(renewal.dueInDays)

  return (
    <span className="grid min-w-0 gap-0.5">
      <span
        className={cn(
          'truncate font-medium',
          dueTone(renewal.dueInDays),
          selectedText,
        )}
        data-urgency={urgency}
      >
        {labels.due(urgency, renewal.dueInDays)}
      </span>
      <span className="truncate text-muted-foreground tabular-nums">
        {formatter.date(renewal.renewalDate)}
      </span>
    </span>
  )
}

/** Cell with the annual recurring revenue of a renewal and its upside. */
export function ArrCell({
  formatter,
  labels,
  renewal,
}: Readonly<{
  /**
   * Formatter for numbers, currency, percentages and dates, built from `locale`
   * and `currency`.
   */
  formatter: TableFormatter
  /** Resolved texts of the block, with every key present. */
  labels: RevenueRenewalsLabels
  /** The renewal row the cell renders. */
  renewal: RevenueRenewal
}>) {
  const hasUpside = renewal.upside > 0

  return (
    <span className="grid min-w-0 gap-0.5">
      <span className="font-medium tabular-nums">
        {formatter.money(renewal.arr)}
      </span>
      <span
        className={cn(
          'truncate tabular-nums',
          hasUpside
            ? cn('text-success-foreground', selectedText)
            : 'text-muted-foreground',
        )}
        data-upside={hasUpside ? 'positive' : 'none'}
      >
        {labels.upside(formatter.money(renewal.upside))}
      </span>
    </span>
  )
}

/** Cell with the account health as a percentage and a bar. */
export function HealthCell({
  formatter,
  health,
  labels,
}: Readonly<{
  /**
   * Formatter for numbers, currency, percentages and dates, built from `locale`
   * and `currency`.
   */
  formatter: TableFormatter
  /** Account health as a ratio from 0 to 1. */
  health: number
  /** Resolved texts of the block, with every key present. */
  labels: RevenueRenewalsLabels
}>) {
  const level = healthLevel(health)
  const percent = formatter.percent(health)

  return (
    <div className="grid min-w-0 gap-1" data-health={level}>
      <div aria-hidden="true" className="flex items-center gap-2">
        <span className="block h-1.5 w-20 shrink-0 overflow-hidden rounded-full bg-muted">
          <span
            className={cn('block h-full rounded-full', healthBars[level])}
            style={{ width: `${Math.min(Math.max(health, 0), 1) * 100}%` }}
          />
        </span>
        <span className="text-muted-foreground tabular-nums">{percent}</span>
      </div>
      <span aria-hidden="true" className="text-muted-foreground">
        {labels.health[level]}
      </span>
      <span className="sr-only">
        {labels.healthScore(percent, labels.health[level])}
      </span>
    </div>
  )
}

/** Read-only select that shows the pipeline stage of a renewal. */
export function StageCell({
  labels,
  options,
  stage,
}: Readonly<{
  /** Resolved texts of the block, with every key present. */
  labels: RevenueRenewalsLabels
  /** The options the select offers, with their labels and tones. */
  options: readonly PropertyOption[]
  /** Pipeline stage of the renewal. */
  stage: RevenueRenewalsStage
}>) {
  return (
    <DataSelect
      ariaLabel={labels.columns.stage}
      options={options}
      value={stage}
    />
  )
}

/** Read-only select that shows the risk level of a renewal. */
export function RiskCell({
  labels,
  options,
  risk,
}: Readonly<{
  /** Resolved texts of the block, with every key present. */
  labels: RevenueRenewalsLabels
  /** The options the select offers, with their labels and tones. */
  options: readonly PropertyOption[]
  /** Risk level of the renewal. */
  risk: RevenueRenewalsRisk
}>) {
  return (
    <DataSelect
      ariaLabel={labels.columns.risk}
      options={options}
      value={risk}
    />
  )
}
