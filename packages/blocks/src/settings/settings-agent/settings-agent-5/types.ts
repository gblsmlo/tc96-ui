import type { SettingsLoadLabels, SettingsLoadProps } from '../../shared/types'
import type { SettingsAgentOrderAction } from '../shared/types'

/** An argument passed to the runtime. */
export interface SettingsAgent5Argument {
  /** What the argument does. */
  description?: string
  /** Identifies the argument in the callbacks. */
  id: string
  /** The argument with its value, such as `--max-turns 40`. */
  text: string
}

/** Action ids that `onArgumentAction` reports. */
export type SettingsAgent5ArgumentAction = SettingsAgentOrderAction

/** The texts of the block; every key has an English default. */
export interface SettingsAgent5Labels extends SettingsLoadLabels {
  actions: (argument: string) => string
  add: string
  commandLine: string
  copyCommandLine: string
  description: string
  edit: string
  emptyDescription: string
  emptyTitle: string
  moveDown: string
  moveUp: string
  remove: string
  title: string
}

/** Props of SettingsAgent5. */
export interface SettingsAgent5Props extends SettingsLoadProps {
  /** The arguments, in the order the runtime receives them. */
  args: SettingsAgent5Argument[]
  /** Merged into the root element's classes. */
  className?: string
  /**
   * The command the runtime runs with the arguments, already quoted for its
   * shell. The block shows it as it comes.
   */
  commandLine: string
  /** Overrides the English texts of the block; keys left out keep their defaults. */
  labels?: Partial<SettingsAgent5Labels>
  /**
   * Called when the add button is clicked. Without it the button is not
   * rendered.
   */
  onAdd?: () => void
  /**
   * Called with the id of the argument and the action picked in its row menu.
   * Without it the menu is not rendered.
   */
  onArgumentAction?: (
    argumentId: string,
    action: SettingsAgent5ArgumentAction,
  ) => void
  /**
   * Called when the copy button of the command line is clicked. Without it the
   * button is not rendered.
   */
  onCopyCommandLine?: () => void
}
