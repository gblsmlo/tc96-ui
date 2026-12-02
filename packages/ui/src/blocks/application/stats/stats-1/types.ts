import type { TrendIndicatorLabels } from '@tc96/ui/patterns/widgets/shared/trend-indicator'
import type { StatsLoadLabels, StatsLoadProps } from '../shared/types'

export type Stats1ValueKind = 'currency' | 'number' | 'percent'

export interface Stats1Stat {
  change?: number
  id: string
  kind?: Stats1ValueKind
  label: string
  value: number
}

export type Stats1Action = 'details' | 'export'

export interface Stats1Labels extends StatsLoadLabels {
  actions: (label: string) => string
  details: string
  emptyDescription: string
  emptyTitle: string
  export: string
  title: string
  trend: TrendIndicatorLabels
}

export interface Stats1Props extends StatsLoadProps {
  /** Class names merged into the root element. */
  className?: string
  /**
   * ISO 4217 code of the currency used to format money values. Defaults to
   * `BRL`.
   */
  currency?: string
  /** Overrides for the block texts; keys left out keep the pt-BR defaults. */
  labels?: Partial<Stats1Labels>
  /** BCP 47 locale used to format numbers and dates. Defaults to `pt-BR`. */
  locale?: string
  /**
   * Called with the stat id and the chosen action when a card menu item is
   * picked; without it the card menus are not rendered.
   */
  onStatAction?: (statId: string, action: Stats1Action) => void
  /** The cards, in order; an empty array shows the empty state. */
  stats: Stats1Stat[]
}
