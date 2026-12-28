import type { SettingsLoadLabels, SettingsLoadProps } from '../../shared/types'

/** An environment variable the runtime sets for the agent. */
export interface SettingsAgent4Variable {
  /** Identifies the variable in the callbacks. */
  id: string
  /** Name of the variable, such as `LOG_LEVEL`. */
  key: string
  /** Masks the value until the person reveals it. */
  secret?: boolean
  /**
   * The value. Leave it out for a secret that is fetched only when revealed:
   * `onReveal` asks for it, and the value shows once it is passed.
   */
  value?: string
}

/** Action ids that `onVariableAction` reports. */
export type SettingsAgent4Action = 'edit' | 'remove'

/** The texts of the block; every key has an English default. */
export interface SettingsAgent4Labels extends SettingsLoadLabels {
  actions: (key: string) => string
  add: string
  columnActions: string
  columnKey: string
  columnValue: string
  copy: (key: string) => string
  description: string
  edit: string
  emptyDescription: string
  emptyTitle: string
  hiddenValue: string
  hide: (key: string) => string
  remove: string
  reveal: (key: string) => string
  title: string
}

/** Props of SettingsAgent4. */
export interface SettingsAgent4Props extends SettingsLoadProps {
  /** Merged into the root element's classes. */
  className?: string
  /** Overrides the English texts of the block; keys left out keep their defaults. */
  labels?: Partial<SettingsAgent4Labels>
  /**
   * Called when the add button is clicked. Without it the button is not
   * rendered.
   */
  onAdd?: () => void
  /**
   * Called with the id of the variable when its copy button is clicked. Without
   * it the button is not rendered.
   */
  onCopy?: (variableId: string) => void
  /**
   * Called with the id of a secret revealed without a `value`. Without it only
   * a secret that has a `value` can be revealed.
   */
  onReveal?: (variableId: string) => void
  /**
   * Called with the id of the variable and the action picked in its row menu.
   * Without it the menu is not rendered.
   */
  onVariableAction?: (variableId: string, action: SettingsAgent4Action) => void
  /** The variables, in order. An empty list shows the empty state. */
  variables: SettingsAgent4Variable[]
}
