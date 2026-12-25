import type { SettingsLoadLabels, SettingsLoadProps } from '../../shared/types'
/** The current subscription plan. */
export interface SettingsAccount2Plan {
  /** Name shown for the plan. */
  name: string
  /** Monthly price, formatted with `currency` and `locale`. */
  price: number
  /** Renewal date, already formatted for display. */
  renewsOn: string
}

/** One usage metric of the plan, drawn as a gauge. */
export interface SettingsAccount2Usage {
  /** Identifies the usage in the callbacks. */
  id: string
  /** Text shown for the usage. */
  label: string
  /** Maximum of the metric; the gauge is full at this value. */
  limit: number
  /** Unit appended to the used and limit values. */
  unit?: string
  /** Amount used so far. */
  used: number
}

/** The texts of the block; every key has an English default. */
export interface SettingsAccount2Labels extends SettingsLoadLabels {
  changePlan: string
  perMonth: string
  planTitle: string
  renewsOn: (date: string) => string
  title: string
  usage: (used: number, limit: number, unit?: string) => string
  usageTitle: string
}

/** Props of SettingsAccount2. */
export interface SettingsAccount2Props extends SettingsLoadProps {
  /** Merged into the root element's classes. */
  className?: string
  /** ISO 4217 currency code used to format amounts. Defaults to `BRL`. */
  currency?: string
  /** Overrides the English texts of the block; keys left out keep their defaults. */
  labels?: Partial<SettingsAccount2Labels>
  /** BCP 47 locale used to format amounts. Defaults to `en-US`. */
  locale?: string
  /**
   * Called when the change-plan button is clicked. Without it the button is not
   * rendered.
   */
  onChangePlan?: () => void
  /** The current plan shown at the top of the card. */
  plan: SettingsAccount2Plan
  /** The usage metrics of the plan, one gauge each. */
  usage: SettingsAccount2Usage[]
}
