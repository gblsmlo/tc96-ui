import {
  ArrowDownIcon,
  ArrowUpIcon,
  EnvelopeSimpleIcon,
  ImageIcon,
  MagnifyingGlassIcon,
  MinusIcon,
  PlayIcon,
  UsersThreeIcon,
} from '@phosphor-icons/react'
import { IconFrame } from '@tc96/primitives/icon-frame'
import { defineStatusAppearance } from '@tc96/primitives/lib/vocabulary'
import type { CollectionCellProps } from '@tc96/patterns/collection/parts'
import { cn } from '@tc96/utils'
import type { ComponentType } from 'react'
import {
  DataSelect,
  dataSelectOptions,
} from '../../shared/properties/data-properties'
import type { marketing1Definition } from './marketing-1-definition'
import { marketingStatuses } from './marketing-options'
import { buildSparklinePath } from './sparkline'
import type {
  MarketingChannel,
  MarketingDeltaDirection,
  MarketingPartsOptions,
  MarketingStatus,
} from './types'

/** The props every cell of `marketing1Parts` receives. */
export type MarketingCellProps = CollectionCellProps<
  typeof marketing1Definition,
  MarketingPartsOptions
>

export const marketingStatusAppearance =
  defineStatusAppearance<MarketingStatus>({
    active: 'in-progress',
    ended: 'done',
    learning: 'in-review',
    paused: 'todo',
  })

const channelIcons = {
  display: ImageIcon,
  email: EnvelopeSimpleIcon,
  search: MagnifyingGlassIcon,
  social: UsersThreeIcon,
  video: PlayIcon,
} as const satisfies Record<
  MarketingChannel,
  ComponentType<{ 'aria-hidden'?: 'true' }>
>

const deltaIcons = {
  down: ArrowDownIcon,
  flat: MinusIcon,
  up: ArrowUpIcon,
} as const

const deltaTones = {
  bad: 'text-destructive-foreground',
  flat: 'text-muted-foreground',
  good: 'text-success-foreground',
} as const

const sparklineBox = { height: 24, width: 72 }

const fill = (text: string, values: Readonly<Record<string, string>>) =>
  text.replace(/\{(\w+)\}/g, (match, key: string) => values[key] ?? match)

const countryFlag = (code: string): string =>
  /^[A-Za-z]{2}$/.test(code)
    ? [...code.toUpperCase()]
        .map((letter) =>
          String.fromCodePoint(0x1f1e6 + letter.charCodeAt(0) - 65),
        )
        .join('')
    : ''

const deltaDirection = (value: number): MarketingDeltaDirection =>
  value > 0 ? 'up' : value < 0 ? 'down' : 'flat'

/** The channel icon, the name, the country and the objective of the campaign. */
export function MarketingCampaignCell({ record, texts }: MarketingCellProps) {
  const Icon = channelIcons[record.channel]

  return (
    <div className="flex min-w-0 items-center gap-3">
      <IconFrame shape="rounded" size="sm">
        <Icon aria-hidden="true" />
        <span className="sr-only">{texts.channels[record.channel]}</span>
      </IconFrame>
      <span className="grid min-w-0 gap-0.5">
        <span className="truncate font-medium">{record.name}</span>
        <span className="flex items-center gap-1.5 text-muted-foreground">
          <span aria-hidden="true">{countryFlag(record.country)}</span>
          <span>{record.country.toUpperCase()}</span>
          <span aria-hidden="true">·</span>
          <span className="truncate">{record.objective}</span>
        </span>
      </span>
    </div>
  )
}

/** The status of the campaign, read-only. */
export function MarketingStatusCell({ labels, record }: MarketingCellProps) {
  return (
    <DataSelect
      ariaLabel={labels.columns.status}
      options={dataSelectOptions(
        marketingStatuses,
        labels.options.status,
        marketingStatusAppearance,
      )}
      value={record.status}
    />
  )
}

function DeltaText({
  favorableWhen,
  cell: { options, texts },
  value,
}: Readonly<{
  favorableWhen: 'down' | 'up'
  cell: MarketingCellProps
  value: number
}>) {
  const direction = deltaDirection(value)
  const Icon = deltaIcons[direction]
  const favorable = direction === favorableWhen
  const tone = direction === 'flat' ? 'flat' : favorable ? 'good' : 'bad'
  const description =
    direction === 'flat'
      ? texts.delta.flat
      : texts.delta[direction][favorable ? 'favorable' : 'unfavorable']

  return (
    <span
      className={cn(
        'inline-flex items-center gap-0.5 tabular-nums',
        deltaTones[tone],
      )}
      data-delta={direction}
      data-tone={tone}
    >
      <Icon aria-hidden="true" className="size-3" />
      <span className="sr-only">{description} </span>
      {options.format.delta(Math.abs(value)).replace(/^[+-]/, '')}
    </span>
  )
}

function MetricWithDelta({
  cell,
  delta,
  favorableWhen,
  value,
}: Readonly<{
  cell: MarketingCellProps
  delta: number
  favorableWhen: 'down' | 'up'
  value: string
}>) {
  return (
    <span className="grid justify-items-end">
      <span className="tabular-nums">{value}</span>
      <DeltaText cell={cell} favorableWhen={favorableWhen} value={delta} />
    </span>
  )
}

/** The spend and its share of the budget. */
export function MarketingSpendCell({
  options,
  record,
  texts,
}: MarketingCellProps) {
  const { format } = options
  return (
    <span className="grid justify-items-end">
      <span className="tabular-nums">{format.money(record.spend)}</span>
      <span className="text-muted-foreground tabular-nums">
        {fill(texts.ofBudget, {
          percent: format.percent(
            record.budget > 0 ? record.spend / record.budget : 0,
          ),
        })}
      </span>
    </span>
  )
}

/** The conversions with their change; a rise reads as favorable. */
export function MarketingConversionsCell(cell: MarketingCellProps) {
  return (
    <MetricWithDelta
      cell={cell}
      delta={cell.record.conversionsDelta}
      favorableWhen="up"
      value={cell.options.format.number(cell.record.conversions)}
    />
  )
}

/** The CPA with its change; a fall reads as favorable. */
export function MarketingCpaCell(cell: MarketingCellProps) {
  return (
    <MetricWithDelta
      cell={cell}
      delta={cell.record.cpaDelta}
      favorableWhen="down"
      value={cell.options.format.money(cell.record.cpa, 2)}
    />
  )
}

/** The trend line, tinted by whether it ended above where it started; assistive technology reads the first and last values instead of the drawing. */
export function MarketingTrendCell({
  options,
  record,
  texts,
}: MarketingCellProps) {
  const points = record.trend
  const first = points[0] ?? 0
  const last = points.at(-1) ?? 0

  return (
    <span className="inline-flex items-center">
      <svg
        aria-hidden="true"
        className={cn(
          'h-6 w-18 overflow-visible',
          last >= first
            ? 'text-success-foreground'
            : 'text-destructive-foreground',
        )}
        data-slot="sparkline"
        fill="none"
        viewBox={`0 0 ${sparklineBox.width} ${sparklineBox.height}`}
      >
        <path
          d={buildSparklinePath(points, sparklineBox)}
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
        />
      </svg>
      <span className="sr-only">
        {fill(texts.trendSummary, {
          from: options.format.number(first),
          to: options.format.number(last),
        })}
      </span>
    </span>
  )
}

/** The ROAS and a bar marking its target. */
export function MarketingRoasCell({
  options,
  record,
  texts,
}: MarketingCellProps) {
  const { format } = options
  const scale = Math.max(record.roas, record.roasTarget, 1) * 1.25
  const value = `${format.number(record.roas, 1)}x`
  const target = `${format.number(record.roasTarget, 1)}x`
  const reached = record.roas >= record.roasTarget

  return (
    <div className="flex items-center gap-2">
      <span
        aria-hidden="true"
        className="relative block h-2 w-16 shrink-0 rounded-full bg-muted"
        data-slot="bullet-bar"
      >
        <span
          className={cn(
            'absolute inset-y-0 start-0 block rounded-full',
            reached ? 'bg-success' : 'bg-warning',
          )}
          style={{ width: `${(record.roas / scale) * 100}%` }}
        />
        <span
          className="-inset-y-0.5 absolute block w-0.5 bg-foreground"
          style={{
            insetInlineStart: `${(record.roasTarget / scale) * 100}%`,
          }}
        />
      </span>
      <span aria-hidden="true" className="text-sm tabular-nums">
        {value}
      </span>
      <span className="sr-only">
        {fill(texts.roasOfTarget, { target, value })}
      </span>
    </div>
  )
}

/** The share of new buyers as a percentage and a bar. */
export function MarketingNewBuyersCell({
  options,
  record,
  texts,
}: MarketingCellProps) {
  const ratio = record.newBuyers
  const percent = options.format.percent(ratio)

  return (
    <div className="flex items-center gap-2">
      <span
        aria-hidden="true"
        className="block h-2 w-16 shrink-0 overflow-hidden rounded-full bg-muted"
        data-slot="share-bar"
      >
        <span
          className="block h-full rounded-full bg-primary"
          style={{ width: `${Math.min(Math.max(ratio, 0), 1) * 100}%` }}
        />
      </span>
      <span aria-hidden="true" className="text-sm tabular-nums">
        {percent}
      </span>
      <span className="sr-only">{fill(texts.newBuyersShare, { percent })}</span>
    </div>
  )
}
