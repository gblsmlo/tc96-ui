import type { StatsLoadLabels, StatsLoadProps } from '../shared/types'
export interface Stats2Labels extends StatsLoadLabels {
  billed: string
  quota: string
  renewsOn: (date: string) => string
  title: string
  upgrade: string
  usage: (used: string, limit: string) => string
}

export interface Stats2Props extends StatsLoadProps {
  /** Class names merged into the root element. */
  className?: string
  /** Billed amount for the period, in currency units. */
  cost: number
  /**
   * ISO 4217 code of the currency used to format money values. Defaults to
   * `BRL`.
   */
  currency?: string
  /** Overrides for the block texts; keys left out keep the pt-BR defaults. */
  labels?: Partial<Stats2Labels>
  /** Quota limit; the meter is full when `used` reaches it. */
  limit: number
  /** BCP 47 locale used to format numbers and dates. Defaults to `pt-BR`. */
  locale?: string
  /**
   * Called when the upgrade button is pressed; without it the button is not
   * rendered.
   */
  onUpgrade?: () => void
  /** When the quota renews. */
  renewsAt: Date
  /** IANA time zone used to show `renewsAt`; defaults to the viewer zone. */
  timeZone?: string
  /** Amount of the quota used so far. */
  used: number
}
