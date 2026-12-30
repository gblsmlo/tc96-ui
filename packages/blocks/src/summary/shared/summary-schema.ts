import type { TrendIndicatorLabels } from '@tc96/patterns/widgets/shared/trend-indicator'
import type { SummaryIconName } from './summary-icons'

/** A text by quantity; `{count}` is replaced by the number. */
export interface SummaryCountText {
  readonly one: string
  readonly other: string
}

export type SummaryText = string | SummaryCountText

export type SummaryNumberFormat = 'amount' | 'count' | 'percent'

export type SummaryTone =
  'danger' | 'light' | 'neutral' | 'solid' | 'strong' | 'success' | 'warning'

export interface SummaryCaptionDefinition {
  /** The words after the value, or around it when they hold `{value}`. */
  readonly label: SummaryText
  /** Defaults to `count`. */
  readonly format?: SummaryNumberFormat | 'dateTime' | 'relativeTime' | 'trend'
  /** Colors the value as a problem when it is above zero. */
  readonly alert?: boolean
  /** Shown when the caption has no value. */
  readonly empty?: string
  /** What a screen reader says before a `trend`; defaults to English. */
  readonly directions?: TrendIndicatorLabels
}

interface SummaryStatBase {
  readonly id: string
  /** In a `days` stat, `{count}` is the number of days. */
  readonly label: SummaryText
  readonly icon: SummaryIconName
  /** Defaults to `count`. */
  readonly format?: SummaryNumberFormat
  /** Writes the sign of a value above zero too. */
  readonly signed?: boolean
  readonly caption?: SummaryCaptionDefinition
  /** Shown in place of a `null` value. */
  readonly noValue?: string
}

export interface SummaryPart {
  readonly id: string
  readonly label: string
}

export interface SummaryTonePart extends SummaryPart {
  readonly tone: SummaryTone
}

export interface SummarySplitPart {
  readonly id: string
  readonly tone: SummaryTone
  /** Puts the part in the legend; leave it out when the caption says it. */
  readonly label?: string
}

export interface SummaryTrendStat extends SummaryStatBase {
  readonly kind: 'trend'
}

export interface SummaryDaysStat extends SummaryStatBase {
  readonly kind: 'days'
}

export interface SummarySplitStat extends SummaryStatBase {
  readonly kind: 'split'
  readonly parts: readonly SummarySplitPart[]
}

export interface SummaryCompareStat extends SummaryStatBase {
  readonly kind: 'compare'
  readonly parts: readonly SummaryTonePart[]
}

export interface SummaryListStat extends SummaryStatBase {
  readonly kind: 'list'
  readonly parts: readonly SummaryPart[]
}

export interface SummaryProgressStat extends SummaryStatBase {
  readonly kind: 'progress'
  /** Accessible name of the bar. */
  readonly progressLabel: string
}

export interface SummaryNextStat extends SummaryStatBase {
  readonly kind: 'next'
  readonly nextLabel?: string
}

export type SummaryStat =
  | SummaryCompareStat
  | SummaryDaysStat
  | SummaryListStat
  | SummaryNextStat
  | SummaryProgressStat
  | SummarySplitStat
  | SummaryTrendStat

export interface SummaryDefinition {
  /** Names the row, and the card that takes its place on an error. */
  readonly title: string
  readonly labels: {
    readonly empty: string
    readonly errorDescription: string
    readonly errorTitle: string
    readonly loading: string
    readonly retry: string
  }
  readonly stats: readonly SummaryStat[]
}

export interface SummaryDay {
  /** A `YYYY-MM-DD` key. */
  readonly date: string
  readonly value: number | null
  /** Draws whether the day went well, in place of its size. */
  readonly status?: 'bad' | 'good'
}

export interface SummaryStatValue {
  readonly value: number | null
  /** A number, or an ISO instant for `dateTime` and `relativeTime`. */
  readonly caption?: number | string | null
}

export interface SummaryProgressValue {
  readonly max: number
  readonly value: number
  readonly alert?: boolean
}

export interface SummaryNextValue {
  readonly name: string
  /** A `YYYY-MM-DD` key. */
  readonly date?: string
}

type PartIdOf<S> = S extends {
  readonly parts: readonly { readonly id: infer Id extends string }[]
}
  ? Id
  : never

export type SummaryStatValueOf<S> = SummaryStatValue &
  (S extends { readonly kind: 'trend' }
    ? { readonly history?: readonly number[] }
    : S extends { readonly kind: 'days' }
      ? { readonly days: readonly SummaryDay[] }
      : S extends { readonly kind: 'progress' }
        ? { readonly progress?: SummaryProgressValue }
        : S extends { readonly kind: 'next' }
          ? { readonly next?: SummaryNextValue }
          : { readonly parts: Readonly<Record<PartIdOf<S>, number>> })

/** What the app passes for a schema: one ready value per stat, by id. */
export type SummaryValue<D extends SummaryDefinition> = {
  readonly [S in D['stats'][number] as S['id']]: SummaryStatValueOf<S>
}

function assertUnique(ids: readonly string[], what: string) {
  const seen = new Set<string>()
  for (const id of ids) {
    if (id === '') throw new Error(`defineSummary: a ${what} has an empty id`)
    if (seen.has(id))
      throw new Error(`defineSummary: duplicate ${what} "${id}"`)
    seen.add(id)
  }
}

export function defineSummary<const D extends SummaryDefinition>(schema: D): D {
  if (schema.stats.length === 0)
    throw new Error('defineSummary: a summary has no stat')
  assertUnique(
    schema.stats.map((stat) => stat.id),
    'stat',
  )
  for (const stat of schema.stats)
    if ('parts' in stat)
      assertUnique(
        stat.parts.map((part) => part.id),
        `part of "${stat.id}"`,
      )
  return schema
}
