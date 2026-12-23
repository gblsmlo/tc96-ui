import type { ComponentType } from 'react'
import type { SettingsLoadLabels, SettingsLoadProps } from '../../shared/types'

/** An icon component accepting a `className`. */
export type SettingsCatalog3RuleIcon = ComponentType<{ className?: string }>

/** An automation rule: when a field matches a value, apply an action. */
export interface SettingsCatalog3Rule {
  /** The "then" part: its text and an optional icon. */
  action: { icon?: SettingsCatalog3RuleIcon; text: string }
  /** The property the rule tests, already labelled. */
  field: string
  /** Identifies the rule in the callbacks. */
  id: string
  /** The comparison, already worded (for example "is equal to"). */
  operator: string
  /** The value compared against: its label and an optional icon. */
  value: { icon?: SettingsCatalog3RuleIcon; label: string }
}

/** Action ids that `onRuleAction` reports. */
export type SettingsCatalog3Action = 'edit' | 'delete'

/** The texts of the block; every key has an English default. */
export interface SettingsCatalog3Labels extends SettingsLoadLabels {
  actions: (field: string, operator: string, value: string) => string
  addRule: string
  condition: string
  delete: string
  description: string
  edit: string
  emptyDescription: string
  emptyTitle: string
  thenLabel: string
  title: string
  whenLabel: string
}

/** Props of SettingsCatalog3. */
export interface SettingsCatalog3Props extends SettingsLoadProps {
  /** Merged into the root element's classes. */
  className?: string
  /** Overrides the English texts of the block; keys left out keep their defaults. */
  labels?: Partial<SettingsCatalog3Labels>
  /**
   * Called when the create button is clicked. Without it the button is not
   * rendered.
   */
  onCreate?: () => void
  /** Called with the id of the rule and the action picked in its row menu. */
  onRuleAction?: (ruleId: string, action: SettingsCatalog3Action) => void
  /** The rules to list. An empty list shows the empty state. */
  rules: SettingsCatalog3Rule[]
}
