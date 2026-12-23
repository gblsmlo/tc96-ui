import type { SettingsLoadLabels, SettingsLoadProps } from '../../shared/types'
/** A cost center of the workspace. */
export interface SettingsCatalog10CostCenter {
  /** Count of ledger entries posted to the cost center. */
  entries: number
  /** Identifies the cost center in the callbacks. */
  id: string
  /** Name shown for the cost center. */
  name: string
}

/** The texts of the block; every key has an English default. */
export interface SettingsCatalog10Labels extends SettingsLoadLabels {
  actions: (name: string) => string
  archive: string
  archived: string
  description: string
  edit: string
  emptyDescription: string
  emptyTitle: string
  entries: (count: number) => string
  newCostCenter: string
  restore: string
  title: string
}

/** Action ids that `onCostCenterAction` reports. */
export type SettingsCatalog10Action = 'edit' | 'archive' | 'restore'

/** Props of SettingsCatalog10. */
export interface SettingsCatalog10Props extends SettingsLoadProps {
  /**
   * Archived cost centers, shown in a collapsed group; the group is hidden when
   * the list is empty.
   */
  archivedCostCenters?: SettingsCatalog10CostCenter[]
  /** Merged into the root element's classes. */
  className?: string
  /** The active cost centers. An empty list shows the empty state. */
  costCenters: SettingsCatalog10CostCenter[]
  /** Overrides the English texts of the block; keys left out keep their defaults. */
  labels?: Partial<SettingsCatalog10Labels>
  /**
   * Called with the id of the cost center and the action picked in its row
   * menu.
   */
  onCostCenterAction?: (
    costCenterId: string,
    action: SettingsCatalog10Action,
  ) => void
  /**
   * Called when the create button is clicked. Without it the button is not
   * rendered.
   */
  onCreate?: () => void
}
