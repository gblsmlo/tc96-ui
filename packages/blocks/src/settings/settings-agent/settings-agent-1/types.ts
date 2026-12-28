import type { SettingsLoadLabels, SettingsLoadProps } from '../../shared/types'
import type { SettingsAgentOrderAction } from '../shared/types'

/** A sentence the agent offers to begin a conversation. */
export interface SettingsAgent1Starter {
  /** Identifies the starter in the callbacks. */
  id: string
  /** The sentence. */
  text: string
}

/** Action ids that `onStarterAction` reports. */
export type SettingsAgent1StarterAction = SettingsAgentOrderAction

/** The texts of the block; every key has an English default. */
export interface SettingsAgent1Labels extends SettingsLoadLabels {
  addStarter: string
  avatarDescription: string
  avatarTitle: string
  description: string
  descriptionDescription: string
  descriptionTitle: string
  editStarter: string
  moveStarterDown: string
  moveStarterUp: string
  nameDescription: string
  nameTitle: string
  removeStarter: string
  starterActions: (text: string) => string
  startersDescription: string
  startersEmptyDescription: string
  startersEmptyTitle: string
  startersTitle: string
  title: string
  uploadAvatar: string
}

/** Props of SettingsAgent1. */
export interface SettingsAgent1Props extends SettingsLoadProps {
  /** Initials shown in the avatar button while there is no picture. */
  avatarInitials: string
  /** Address of the picture of the agent; the initials show without it. */
  avatarUrl?: string
  /** Merged into the root element's classes. */
  className?: string
  /** What the agent does, in a sentence or two. */
  description: string
  /** Overrides the English texts of the block; keys left out keep their defaults. */
  labels?: Partial<SettingsAgent1Labels>
  /** The name of the agent. */
  name: string
  /**
   * Called with the text when the description loses focus with another value.
   * Without it the field is read-only.
   */
  onDescriptionCommit?: (description: string) => void
  /**
   * Called with the text when the name loses focus, or on Enter, with another
   * value. Without it the field is disabled.
   */
  onNameCommit?: (name: string) => void
  /**
   * Called with the id of the starter and the action picked in its row menu.
   * Without it the menu is not rendered.
   */
  onStarterAction?: (
    starterId: string,
    action: SettingsAgent1StarterAction,
  ) => void
  /**
   * Called when the add button of the starters is clicked. Without it the
   * button is not rendered.
   */
  onStarterCreate?: () => void
  /**
   * Called when the avatar button is clicked. Without it the avatar row is not
   * rendered.
   */
  onUploadAvatar?: () => void
  /** The conversation starters, in order. An empty list shows the empty state. */
  starters: SettingsAgent1Starter[]
}
