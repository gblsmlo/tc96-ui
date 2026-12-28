import type { SettingsLoadLabels, SettingsLoadProps } from '../../shared/types'

/** Where a skill comes from. */
export type SettingsAgent7Source = 'marketplace' | 'repository' | 'workspace'

/** A skill of the agent. */
export interface SettingsAgent7Skill {
  /** Whether the agent uses the skill; drives its switch. */
  enabled: boolean
  /** Identifies the skill in the callbacks. */
  id: string
  /** Name of the skill. */
  name: string
  /** Where the skill comes from; sets its icon. */
  source: SettingsAgent7Source
  /** Shown in place of the source label, such as the name of the repository. */
  sourceName?: string
  /** Newer version to update to. Without it the menu has no update item. */
  updateVersion?: string
  /** Installed version, such as `2.1.0`. */
  version: string
}

/** Action ids that `onSkillAction` reports. */
export type SettingsAgent7Action = 'remove' | 'update'

/** The texts of the block; every key has an English default. */
export interface SettingsAgent7Labels extends SettingsLoadLabels {
  actions: (name: string) => string
  add: string
  description: string
  emptyDescription: string
  emptyTitle: string
  remove: string
  /** Name of each source. */
  sources: Record<SettingsAgent7Source, string>
  title: string
  update: (version: string) => string
  updateAvailable: (version: string) => string
  version: (version: string) => string
}

/** Props of SettingsAgent7. */
export interface SettingsAgent7Props extends SettingsLoadProps {
  /** Merged into the root element's classes. */
  className?: string
  /** Overrides the English texts of the block; keys left out keep their defaults. */
  labels?: Partial<SettingsAgent7Labels>
  /**
   * Called when the add button is clicked. Without it the button is not
   * rendered.
   */
  onAdd?: () => void
  /**
   * Called with the skill id and the next value when its switch is toggled.
   * Without it the switches are disabled.
   */
  onEnabledChange?: (skillId: string, enabled: boolean) => void
  /**
   * Called with the skill id and the action picked in its row menu. Without it
   * the menu is not rendered.
   */
  onSkillAction?: (skillId: string, action: SettingsAgent7Action) => void
  /** The skills, in order. An empty list shows the empty state. */
  skills: SettingsAgent7Skill[]
}
