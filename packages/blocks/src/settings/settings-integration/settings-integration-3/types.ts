import type { SettingsLoadLabels, SettingsLoadProps } from '../../shared/types'
/** An API key. */
export interface SettingsIntegration3Key {
  /** Whether the key works; drives its switch. */
  active: boolean
  /** Creation date, already formatted for display. */
  createdAt: string
  /** Identifies the key in the callbacks. */
  id: string
  /**
   * Date of the last use, already formatted; the never-used text shows when
   * omitted.
   */
  lastUsed?: string
  /** The token with its middle hidden; the full token never reaches the block. */
  maskedToken: string
  /** Name shown for the key. */
  name: string
}

/** The texts of the block; every key has an English default. */
export interface SettingsIntegration3Labels extends SettingsLoadLabels {
  actions: (name: string) => string
  columnActions: string
  columnCreated: string
  columnLastUsed: string
  columnName: string
  columnStatus: string
  columnToken: string
  copy: (name: string) => string
  description: string
  emptyDescription: string
  emptyTitle: string
  neverUsed: string
  newKey: string
  revoke: string
  rotate: string
  status: (name: string) => string
  title: string
}

/** Action ids that `onKeyAction` reports. */
export type SettingsIntegration3Action = 'rotate' | 'revoke'

/** Props of SettingsIntegration3. */
export interface SettingsIntegration3Props extends SettingsLoadProps {
  /** Merged into the root element's classes. */
  className?: string
  /** The keys to list. An empty list shows the empty state. */
  keys: SettingsIntegration3Key[]
  /** Overrides the English texts of the block; keys left out keep their defaults. */
  labels?: Partial<SettingsIntegration3Labels>
  /** Called with the key id and the next value when its switch is toggled. */
  onActiveChange?: (keyId: string, active: boolean) => void
  /** Called with the key id when its copy button is clicked. */
  onCopy?: (keyId: string) => void
  /**
   * Called when the create button is clicked. Without it the button is not
   * rendered.
   */
  onCreate?: () => void
  /** Called with the id of the key and the action picked in its row menu. */
  onKeyAction?: (keyId: string, action: SettingsIntegration3Action) => void
}
