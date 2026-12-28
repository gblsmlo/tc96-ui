import type { SettingsLoadLabels, SettingsLoadProps } from '../../shared/types'

/** The rule that buys credits when the balance runs low. */
export interface SettingsAccount5AutoReload {
  /** Whether the rule is on; drives its switch. */
  enabled: boolean
  /** Balance the rule brings the account back to, formatted with `currency` and `locale`. */
  target?: number
  /** Balance at which the rule runs, formatted with `currency` and `locale`. */
  threshold?: number
}

/** One row of the credit grants table. */
export interface SettingsAccount5Grant {
  /** Credit granted, formatted with `currency` and `locale`. */
  amount: number
  /** Date of the grant, already formatted for display. */
  date: string
  /** Shows a badge beside the expiry date. */
  expired?: boolean
  /** Expiry date, already formatted for display. Without it the grant never expires. */
  expiresAt?: string
  /** Identifies the grant. */
  id: string
  /** Credit of the grant not used yet, formatted with `currency` and `locale`. */
  remaining: number
}

/** The texts of the block; every key has an English default. */
export interface SettingsAccount5Labels extends SettingsLoadLabels {
  autoReloadOff: string
  autoReloadRule: (threshold: string, target: string) => string
  autoReloadTitle: string
  balance: string
  buyCredits: string
  columnAmount: string
  columnDate: string
  columnExpires: string
  columnRemaining: string
  description: string
  edit: string
  editAutoReload: string
  emptyDescription: string
  emptyTitle: string
  expired: string
  grantsTitle: string
  monthlyLimitDescription: string
  monthlyLimitTitle: string
  noExpiry: string
  title: string
}

/** Props of SettingsAccount5. */
export interface SettingsAccount5Props extends SettingsLoadProps {
  /** The auto-reload rule shown in its row. */
  autoReload: SettingsAccount5AutoReload
  /** Credit left, formatted with `currency` and `locale`. */
  balance: number
  /** Merged into the root element's classes. */
  className?: string
  /** ISO 4217 currency code used to format amounts. Defaults to `BRL`. */
  currency?: string
  /** The credit grants table rows. An empty list shows the empty state. */
  grants: SettingsAccount5Grant[]
  /** Overrides the English texts of the block; keys left out keep their defaults. */
  labels?: Partial<SettingsAccount5Labels>
  /** BCP 47 locale used to format amounts. Defaults to `en-US`. */
  locale?: string
  /**
   * The most auto-reload may buy in a month, formatted with `currency` and
   * `locale`. Without it the row is not rendered.
   */
  monthlyLimit?: number
  /**
   * Called with the next value when the auto-reload switch is toggled. Without
   * it the switch is disabled.
   */
  onAutoReloadChange?: (enabled: boolean) => void
  /**
   * Called when the buy credits button is clicked. Without it the button is not
   * rendered.
   */
  onBuyCredits?: () => void
  /**
   * Called when the edit button of the auto-reload row is clicked. Without it
   * the button is not rendered.
   */
  onEditAutoReload?: () => void
}
