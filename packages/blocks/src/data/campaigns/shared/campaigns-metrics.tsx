import { ArrowDownIcon, ArrowUpIcon, MinusIcon } from '@phosphor-icons/react'
import { cn } from '@tc96/utils'
import { type campaignMetricTexts, fillText } from './campaigns-texts'
import type { CampaignFormat } from './types'

type MetricProps = Readonly<{
  format: CampaignFormat
  texts: typeof campaignMetricTexts
}>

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

const deltaDirection = (value: number): keyof typeof deltaIcons =>
  value > 0 ? 'up' : value < 0 ? 'down' : 'flat'

function DeltaText({
  favorableWhen,
  format,
  texts,
  value,
}: Readonly<{
  favorableWhen: 'down' | 'up'
  value: number
}> &
  MetricProps) {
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
      {format.delta(Math.abs(value)).replace(/^[+-]/, '')}
    </span>
  )
}

/** A value with its change beside it, when there is a period to compare with. */
export function MetricWithDelta({
  delta,
  favorableWhen,
  format,
  texts,
  value,
}: MetricProps &
  Readonly<{
    delta: number | undefined
    favorableWhen: 'down' | 'up'
    value: string
  }>) {
  return (
    <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
      <span className="tabular-nums">{value}</span>
      {delta === undefined ? null : (
        <DeltaText
          favorableWhen={favorableWhen}
          format={format}
          texts={texts}
          value={delta}
        />
      )}
    </span>
  )
}

/** A value and a note on one line; the note is cut when it does not fit. */
export function ValueWithNote({
  note,
  value,
}: Readonly<{ note?: string; value: string }>) {
  return (
    <span className="flex min-w-0 items-center gap-1.5 whitespace-nowrap tabular-nums">
      <span className="shrink-0">{value}</span>
      {note ? (
        <span className="min-w-0 truncate text-muted-foreground">{note}</span>
      ) : null}
    </span>
  )
}

/** The spend and, when known, its share of the budget. */
export function SpendOfBudget({
  budgetShare,
  format,
  spend,
  texts,
}: MetricProps & Readonly<{ budgetShare: number | undefined; spend: number }>) {
  return (
    <ValueWithNote
      note={
        budgetShare === undefined
          ? undefined
          : fillText(texts.ofBudget, { percent: format.percent(budgetShare) })
      }
      value={format.money(spend)}
    />
  )
}

/** The ROAS and a bar marking its target; without a target, only the number. */
export function RoasOfTarget({
  format,
  roas,
  target,
  texts,
}: MetricProps & Readonly<{ roas: number; target: number | undefined }>) {
  const value = `${format.number(roas, 1)}x`
  if (target === undefined)
    return <span className="text-sm tabular-nums">{value}</span>
  const scale = Math.max(roas, target, 1) * 1.25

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
            roas >= target ? 'bg-success' : 'bg-warning',
          )}
          style={{ width: `${(roas / scale) * 100}%` }}
        />
        <span
          className="-inset-y-0.5 absolute block w-0.5 bg-foreground"
          style={{ insetInlineStart: `${(target / scale) * 100}%` }}
        />
      </span>
      <span aria-hidden="true" className="text-sm tabular-nums">
        {value}
      </span>
      <span className="sr-only">
        {fillText(texts.roasOfTarget, {
          target: `${format.number(target, 1)}x`,
          value,
        })}
      </span>
    </div>
  )
}

/** The share of new buyers as a bar and a percentage. */
export function NewBuyersShare({
  format,
  ratio,
  texts,
}: MetricProps & Readonly<{ ratio: number }>) {
  const percent = format.percent(ratio)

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
      <span className="sr-only">
        {fillText(texts.newBuyersShare, { percent })}
      </span>
    </div>
  )
}
