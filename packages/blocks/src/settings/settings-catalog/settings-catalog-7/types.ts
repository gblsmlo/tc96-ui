import type { SettingsLoadLabels, SettingsLoadProps } from '../../shared/types'
/** A reason for losing a lead. */
export interface SettingsCatalog7Reason {
  /** Identifies the reason in the callbacks. */
  id: string
  /** Count of leads lost with this reason. */
  leads: number
  /** Name shown for the reason. */
  name: string
}

/** The texts of the block; every key has an English default. */
export interface SettingsCatalog7Labels extends SettingsLoadLabels {
  actions: (name: string) => string
  allowCustomReason: string
  allowCustomReasonDescription: string
  archive: string
  archived: string
  delete: string
  description: string
  edit: string
  emptyDescription: string
  emptyTitle: string
  leadsLost: (leads: number) => string
  lostLeadsDescription: string
  lostLeadsTitle: string
  newReason: string
  requireReason: string
  requireReasonDescription: string
  restore: string
  title: string
}

/** Action ids that `onReasonAction` reports. */
export type SettingsCatalog7Action = 'edit' | 'archive' | 'restore' | 'delete'

/** Props of SettingsCatalog7. */
export interface SettingsCatalog7Props extends SettingsLoadProps {
  /** Whether sellers may write their own reason; drives its switch. */
  allowCustomReason?: boolean
  /**
   * Archived reasons, shown in a collapsed group; the group is hidden when the
   * list is empty.
   */
  archivedReasons?: SettingsCatalog7Reason[]
  /** Merged into the root element's classes. */
  className?: string
  /** Overrides the English texts of the block; keys left out keep their defaults. */
  labels?: Partial<SettingsCatalog7Labels>
  /** Called with the next value when the custom-reason switch is toggled. */
  onAllowCustomReasonChange?: (checked: boolean) => void
  /**
   * Called when the create button is clicked. Without it the button is not
   * rendered.
   */
  onCreate?: () => void
  /** Called with the id of the reason and the action picked in its row menu. */
  onReasonAction?: (reasonId: string, action: SettingsCatalog7Action) => void
  /** Called with the next value when the require-reason switch is toggled. */
  onRequireReasonChange?: (checked: boolean) => void
  /** The active reasons. An empty list shows the empty state. */
  reasons: SettingsCatalog7Reason[]
  /** Whether a reason is mandatory to mark a lead as lost; drives its switch. */
  requireReason?: boolean
}
