import type { DataOptionAppearance } from '../../shared/properties/types'

export type SupportRuleIcon = 'alert' | 'clock' | 'people' | 'sliders' | 'tag'

export interface SupportScope {
  label: string
  tone?: DataOptionAppearance['tone']
}

export interface SupportRule {
  condition: string
  description: string
  effect: string
  enabled: boolean
  icon: SupportRuleIcon
  id: string
  matches: number
  name: string
  scope: SupportScope
  /** The row opens the rule (reports `open`) only when `true`. */
  readonly openable?: boolean
}

/** A rule as `support2Definition` lists it: `position` is its place in the evaluation order, starting at 1. */
export interface SupportRuleRow extends SupportRule {
  readonly position: number
}

export interface SupportRulesPartsOptions {
  /** Whether the order differs from the saved one: Restaurar ordem is enabled only then; without it the toolbar has no Restaurar ordem. */
  readonly orderChanged?: boolean
}
