import type { Icon } from '@phosphor-icons/react'
import type { SettingsLoadLabels, SettingsLoadProps } from '../../shared/types'

/** A project status. */
export interface SettingsCatalog5Status {
  /** Phosphor icon of the status. */
  icon: Icon
  /** Identifies the status in the callbacks. */
  id: string
  /** Text shown for the status. */
  label: string
  /** Count of projects in the status; the count is hidden when omitted. */
  projects?: number
  /** Class that colours the status icon. */
  toneClassName?: string
}

/** A group of project statuses, for example "In progress". */
export interface SettingsCatalog5Group {
  /** Identifies the group in the callbacks. */
  id: string
  /** The statuses of the group, in order. */
  statuses: SettingsCatalog5Status[]
  /** Title of the group. */
  title: string
}

/** The texts of the block; every key has an English default. */
export interface SettingsCatalog5Labels extends SettingsLoadLabels {
  actions: (name: string) => string
  delete: string
  description: string
  edit: string
  newStatus: string
  projects: (count: number) => string
  title: string
}

/** Action ids that `onStatusAction` reports. */
export type SettingsCatalog5Action = 'edit' | 'delete'

/** Props of SettingsCatalog5. */
export interface SettingsCatalog5Props extends SettingsLoadProps {
  /** Merged into the root element's classes. */
  className?: string
  /** The status groups, in order. */
  groups: SettingsCatalog5Group[]
  /** Overrides the English texts of the block; keys left out keep their defaults. */
  labels?: Partial<SettingsCatalog5Labels>
  /**
   * Called when the create button is clicked. Without it the button is not
   * rendered.
   */
  onCreate?: () => void
  /** Called with the id of the status and the action picked in its row menu. */
  onStatusAction?: (statusId: string, action: SettingsCatalog5Action) => void
}
